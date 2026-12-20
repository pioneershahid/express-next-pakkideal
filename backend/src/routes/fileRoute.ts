import { randomUUID } from "crypto";
import { Router, Response } from "express";
import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { AuthenticatedRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/asyncHandler";

const router = Router();
const bucket = process.env.UPLOADS_BUCKET?.trim();
const endpoint = process.env.S3_ENDPOINT?.trim() || process.env.AWS_ENDPOINT?.trim() || undefined;
const client = new S3Client({ region: process.env.AWS_REGION ?? "us-east-1", requestChecksumCalculation: "WHEN_REQUIRED", ...(endpoint ? { endpoint, forcePathStyle: true } : {}) });
const expiresIn = 300;
const maximumBytes = 10 * 1024 * 1024;
const extensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "application/pdf": "pdf",
};

function ownerPrefix(userId: string): string {
  return `uploads/${encodeURIComponent(userId)}/`;
}

router.post("/signed-url", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!bucket) return res.status(503).json({ message: "File storage is not configured" });
  const { contentType, size } = req.body ?? {};
  if (typeof contentType !== "string" || !Object.prototype.hasOwnProperty.call(extensions, contentType) || !Number.isSafeInteger(size) || size <= 0 || size > maximumBytes) {
    return res.status(400).json({ message: "Provide a supported contentType and file size between 1 byte and 10 MiB" });
  }
  const key = `${ownerPrefix(req.user!.id)}${randomUUID()}.${extensions[contentType]}`;
  const uploadUrl = await getSignedUrl(client, new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: contentType, ContentLength: size }), {
    expiresIn,
    signableHeaders: new Set(["content-type", "content-length"]),
  });
  res.json({ key, uploadUrl, method: "PUT", headers: { "Content-Type": contentType }, expiresIn });
}));

router.get("/download-url", asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!bucket) return res.status(503).json({ message: "File storage is not configured" });
  const key = req.query.key;
  const prefix = ownerPrefix(req.user!.id);
  if (typeof key !== "string" || !key.startsWith(prefix) || !/^[a-f0-9-]{36}\.(jpg|png|webp|gif|pdf)$/.test(key.slice(prefix.length))) {
    return res.status(404).json({ message: "File not found" });
  }
  const downloadUrl = await getSignedUrl(client, new GetObjectCommand({ Bucket: bucket, Key: key }), { expiresIn });
  res.json({ key, downloadUrl, expiresIn });
}));

export default router;
