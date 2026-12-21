import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { jwtVerify } from "jose";
import { TransactWriteCommand } from "@aws-sdk/lib-dynamodb";
import { docClient } from "./database/dynamoClient";
import app from "./app";
vi.hoisted(() => { process.env.COGNITO_USER_POOL_ID = "test-pool"; process.env.COGNITO_CLIENT_ID = "test-client"; });
vi.mock("jose", () => ({createRemoteJWKSet:vi.fn(),jwtVerify:vi.fn()}));
const send = vi.spyOn(docClient,"send");
const listing = {userId:"seller",productId:"listing",name:"Bike",description:"Used bike",price:10000,status:"available",createdAt:"2026-01-01",currency:"EUR"};
const offer = {id:"offer",sellerId:"seller",buyerId:"buyer",productId:"listing",productName:"Bike",amount:9000,currency:"EUR",status:"pending",proposedBy:"buyer",version:1,updatedAt:"2026-01-01"};
beforeEach(()=>{send.mockReset();vi.mocked(jwtVerify).mockImplementation(async token=>({payload:{sub:String(token),token_use:"id",exp:Math.floor(Date.now()/1000)+3600},protectedHeader:{alg:"RS256"}}) as Awaited<ReturnType<typeof jwtVerify>>);});
describe("Marketplace",()=>{
  it("never returns a draft or outdated indexed listing to anonymous visitors",async()=>{send.mockResolvedValueOnce({Items:[listing]} as never).mockResolvedValueOnce({Item:{...listing,status:"draft"}} as never);const response=await request(app).get("/api/v1/catalogue");expect(response.status).toBe(200);expect(response.body.data).toEqual([]);});
  it("requires authentication for offers and rejects self offers",async()=>{expect((await request(app).post("/api/v1/marketplace/offers")).status).toBe(401);expect((await request(app).post("/api/v1/marketplace/offers").set("Authorization","Bearer seller").send({sellerId:"seller",productId:"listing",amount:9000})).status).toBe(400);expect(send).not.toHaveBeenCalled();});
  it("creates offer copies atomically with a listing availability check",async()=>{send.mockResolvedValueOnce({} as never).mockResolvedValueOnce({} as never).mockResolvedValueOnce({Item:listing} as never).mockResolvedValueOnce({} as never);const response=await request(app).post("/api/v1/marketplace/offers").set("Authorization","Bearer buyer").send({sellerId:"seller",productId:"listing",amount:9000});expect(response.status).toBe(201);const command=send.mock.calls[3][0];expect(command).toBeInstanceOf(TransactWriteCommand);expect(command.input).toMatchObject({TransactItems:[{ConditionCheck:{Key:{userId:"seller",productId:"listing"}}},{Put:{Item:{userId:"buyer"}}},{Put:{Item:{userId:"seller"}}}]});});
  it("prevents a proposer accepting their own offer and rejects stale versions",async()=>{send.mockResolvedValueOnce({Item:{offer}} as never).mockResolvedValueOnce({Item:{offer}} as never);expect((await request(app).post("/api/v1/marketplace/offers/offer").set("Authorization","Bearer buyer").send({action:"accept",version:1})).status).toBe(409);expect((await request(app).post("/api/v1/marketplace/offers/offer").set("Authorization","Bearer seller").send({action:"accept",version:0})).status).toBe(409);expect(send).toHaveBeenCalledTimes(2);});
  it("accepts with conditional reservation in the same transaction",async()=>{send.mockResolvedValueOnce({Item:{offer}} as never).mockResolvedValueOnce({} as never);const response=await request(app).post("/api/v1/marketplace/offers/offer").set("Authorization","Bearer seller").send({action:"accept",version:1});expect(response.status).toBe(200);expect(response.body.status).toBe("accepted");expect(send.mock.calls[1][0].input).toMatchObject({TransactItems:[{Put:{Item:{userId:"buyer"}}},{Put:{Item:{userId:"seller"}}},{Update:{Key:{userId:"seller",productId:"listing"},ExpressionAttributeValues:{":expected":"available",":status":"reserved"}}}]});});
  it("rejects moderator access for an ordinary JWT", async () => {
    const response = await request(app).get("/api/v1/marketplace/admin/reports").set("Authorization", "Bearer buyer");
    expect(response.status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });
  it("disallows shipment changes from the buyer and stores seller tracking in both copies", async () => {
    const accepted = { ...offer, status: "accepted", version: 2 };
    send.mockResolvedValueOnce({ Item: { offer: accepted } } as never).mockResolvedValueOnce({ Item: { offer: accepted } } as never).mockResolvedValueOnce({} as never);
    const details = { version: 2, carrier: "Test carrier", trackingNumber: "ABC123" };
    expect((await request(app).post("/api/v1/marketplace/offers/offer/shipment").set("Authorization", "Bearer buyer").send(details)).status).toBe(403);
    const response = await request(app).post("/api/v1/marketplace/offers/offer/shipment").set("Authorization", "Bearer seller").send(details);
    expect(response.status).toBe(200);
    expect(response.body.shipment).toMatchObject({ carrier: "Test carrier", trackingNumber: "ABC123" });
    expect(send.mock.calls[2][0]).toBeInstanceOf(TransactWriteCommand);
  });
  it("prevents a blocked user from making a new offer", async () => {
    send.mockResolvedValueOnce({ Item: { peerId: "seller" } } as never).mockResolvedValueOnce({} as never);
    const response = await request(app).post("/api/v1/marketplace/offers").set("Authorization", "Bearer buyer").send({ sellerId: "seller", productId: "listing", amount: 100 });
    expect(response.status).toBe(403);
    expect(send).toHaveBeenCalledTimes(2);
  });
});
