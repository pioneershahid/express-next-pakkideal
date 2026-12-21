# Historical backend route drafts

This directory contains two earlier file and chat route implementations preserved as learning references. The `.ts.txt` files document the historical approach and review findings. The active Express server uses the TypeScript implementations under `backend/src`, and [tsconfig.json](../tsconfig.json) includes only `src` in the backend compilation. The [Dockerfile](../Dockerfile) also builds the application from `src`.

## Historical and active routes

| Draft | Active implementation | Current endpoint |
|---|---|---|
| [fileRoute.ts.txt](fileRoute.ts.txt) | [fileRoute.ts](../src/routes/fileRoute.ts) | `POST /api/v1/files/signed-url`, `GET /api/v1/files/download-url` |
| [chatRoute.ts.txt](chatRoute.ts.txt) | [chatRoute.ts](../src/routes/chatRoute.ts), [chat data module](../src/data/chat.ts) | `GET /api/v1/chat/conversations`, `GET /api/v1/chat/conversations/:peerId/messages`, Socket.IO `/api/v1/chat/socket.io` |

Both active routes are connected through [app.ts](../src/app.ts). Authentication uses [Cognito verification](../src/middleware/auth.ts).

### File handling

The historical draft uses the older AWS SDK S3 signer with a client-supplied filename and explicit credential configuration. The active implementation uses AWS SDK v3, the configured region and endpoint, and the application's AWS credential chain.

- Authenticated uploads validate supported content types and declared sizes between 1 byte and 10 MiB.
- The backend generates an owner-scoped object key and signs a temporary PUT URL with content type and size. Download signing verifies ownership of the requested key. Both signed URLs expire after five minutes.
- S3 media is private. Public marketplace listing photos are served through the [catalogue routes](../src/routes/catalogueRoutes.ts) after verifying the published listing and its image references.
- The frontend uses [UploadPicker](../../frontend/components/UploadPicker.tsx), [ProductForm](../../frontend/components/ProductPage/ProductForm.tsx) and [ProfileEditor](../../frontend/components/ProfileEditor.tsx). Floci deployments use the [emulator transfer relay](../../frontend/lib/emulator-file-transfer.ts) when configured.

### Live chat

The historical draft associates sockets with client-supplied user IDs and retains conversation history in process memory. The active implementation verifies the Cognito token during the handshake and associates the socket with the authenticated user.

- Messages are validated and checked against blocked-account rules and per-socket rate limits before being saved.
- DynamoDB stores a copy for each participant in a single transaction using the `userId` and `messageKey` table keys. Conversation history survives server restarts and supports cursor pagination.
- Socket.IO emits saved messages to private user rooms. The frontend [ChatBoard](../../frontend/components/ChatContainer/ChatBoard.tsx) combines live events with REST history and refreshes conversation state on reconnect.
- The current service uses Socket.IO rooms within each backend instance. A shared Socket.IO adapter is a future consideration for immediate live delivery across multiple backend tasks. Persisted history is already shared through DynamoDB.

## Verification and further study

Read [filesChat.test.ts](../src/filesChat.test.ts) for the automated coverage of upload authorization, file metadata validation, chat authentication and message handling. Run the backend checks from the `backend/` directory.

```powershell
npm ci
npm test
npm run build
```

For integration testing, use the active frontend and two confirmed test accounts to verify a signed upload, private message exchange, history after reload, and blocked-peer rejection. See the [project README](../../README.md) and [deployment guide](../../infra/README.md) for environment setup.
