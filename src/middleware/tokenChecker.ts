import { Request, Response, NextFunction } from "express";

class TokenChecker {
  public static tokenChecker(req: Request, res: Response, next: NextFunction) {
    try {
      const auth = req.headers.authorization;
      if (auth == "abcdef") {
        next();
      }
    } catch (error: any) {
      next(error);
    }
  }
}

export default TokenChecker;
