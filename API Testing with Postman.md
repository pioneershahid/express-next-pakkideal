# API testing with Postman

PakkiDeal uses Next.js route handlers as the browser-facing API and Express as the underlying service. Test both layers. Run the existing full-stack VS Code launch configuration or use the deployed Floci origins.

## Environment

Create a Postman environment with these variables.

| Variable | Local example |
|---|---|
| web | http://localhost:4306 |
| api | http://localhost:3000/api/v1 |
| sellerId | Seller's Cognito account ID |
| productId | Listing ID |
| offerId | Offer ID from creation response |
| version | Latest offer version |

Use the Postman cookie jar for the web API. POST {{web}}/api/auth/signin with JSON containing email and password. A successful response sets tasks_id_token, an HttpOnly cookie. GET {{web}}/api/users/me returns the verified user ID. For direct Express calls use the ID token from the session cookie as Authorization: Bearer {{idToken}}. Keep passwords and tokens in local secret variables and out of shared collections. Switch accounts by signing out, then signing in as the other participant. Two separate cookie sessions or separate direct API token variables make buyer/seller testing easier.

## Collection and request sequence

| Method | Express path (relative to {{api}}) | Expected |
|---|---|---|
| GET | /catalogue | 200 public listings |
| GET | /catalogue?category=electronics&sort=price-low | 200 filtered results |
| GET | /catalogue/{{sellerId}}/{{productId}} | 200 listing and reviews |
| POST | /products | 201 seller creates listing |
| GET | /products | 200 caller's listings |
| POST | /marketplace/offers | 201 buyer proposes |
| GET | /marketplace/offers | 200 caller's offers |
| POST | /marketplace/offers/{{offerId}} | 200 seller accepts |
| GET | /chat/conversations | 200 data and eligiblePeers |
| GET | /chat/conversations/{{sellerId}}/messages | 200 caller's history |
| POST | /marketplace/offers/{{offerId}} | 200 buyer completes |
| POST | /marketplace/offers/{{offerId}}/review | 201 buyer reviews seller |

### Request bodies

Set Body > raw > JSON and Content-Type: application/json.

Create listing as seller:

```json
{"name":"Wireless headphones","description":"Good condition with case","price":6500,"category":"electronics","location":"Dublin","condition":"good","status":"available","imageKeys":[]}
```

Save the response id to productId and the seller's userId to sellerId. Prices are integer euro cents.

Make offer as buyer:

```json
{"sellerId":"{{sellerId}}","productId":"{{productId}}","amount":5500}
```

Save the offer id and version. As seller, accept:

```json
{"action":"accept","version":{{version}}}
```

Update version from the response after every transition. As buyer, complete with {"action":"complete","version":{{version}}}, then review with {"rating":5,"comment":"Friendly seller, item as described."}.

In Postman's post-response script for offer create/update, save response fields and assert the status:

```javascript
pm.test("Successful response", () => pm.expect(pm.response.code).to.be.oneOf([200, 201]));
const offer = pm.response.json();
pm.environment.set("offerId", offer.id);
pm.environment.set("version", offer.version);
```

## Photo testing

POST /files/signed-url as the seller with {"contentType":"image/webp","size":12345}, using the exact byte count of the actual file. Copy uploadUrl and key from the response. Create a PUT request to uploadUrl, choose binary body and select the image file. Supply the returned Content-Type header, and let Postman calculate Content-Length. After successful upload, PATCH /products/{{productId}} with {"imageKeys":["<returned key>"]}. GET /catalogue/{{sellerId}}/{{productId}}/images/0 should return the image with HTTP 200.

## Socket.IO chat

Use a Socket.IO request in Postman where supported, or the website in two browser profiles. Connect to http://localhost:3000 using path /api/v1/chat/socket.io, websocket transport and the verified ID token in handshake auth as {"token":"<token>"}. Listen for private_chat and emit private_chat with {"to_user":"<peer UUID>","message":"Hello, when can we arrange collection?"}. Check acknowledgements and both participants' delivery. Plain REST requests cannot emit Socket.IO events.

| Scenario | Expected |
|---|---|
| Anonymous REST or socket | 401 or connection rejection |
| Pending offer only, send chat | Error acknowledgement; no persisted message |
| Accepted offer, send chat | Persisted message acknowledgement and delivery |
| Completed offer, send chat | Same as accepted |
| Rejected or cancelled offer only | Error acknowledgement |
| Blocked participant | Error acknowledgement |
| Stale offer version | 409 |
| Buyer accepts own proposal | 409 |
| Third party attempts offer action | 404 |
| Review before completion | 404 |
| Duplicate review | 409 |
| Foreign image key on listing | 400 |
| Public catalogue after reservation | Listing disappears |

Run the collection in sequence and use a separate listing for destructive or state-changing negative tests. The website itself should also be checked for loading, validation, error messages, mobile layout and keyboard access. Existing Vitest and Supertest suites automate backend and frontend regression checks.
