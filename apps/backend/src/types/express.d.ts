declare namespace Express {
  interface UserPayload {
    userId: string;
    email: string;
    region: string;
    name?: string;
  }

  interface Request {
    user?: UserPayload;
  }
}
