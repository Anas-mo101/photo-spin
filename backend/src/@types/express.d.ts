declare namespace Express {
  export interface Request {
    user: { id: string; role: string };
    context: { isVideo: boolean };
  }
}
