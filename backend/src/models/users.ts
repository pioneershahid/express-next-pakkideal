// Cognito owns credentials and identity. The API exposes verified profile claims.
export interface User {
  id: string;
  email?: string;
}
