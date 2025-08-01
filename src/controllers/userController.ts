import UserService from "../services/userService";
import { NextFunction, Request, Response } from "express";

class UserController {
  public static async register(req: Request, res: Response,next:NextFunction) {
    try {
      const data = req.body;
      const created = await UserService.register(data);
      res.status(200).json({
        success: true,
        data: data,
      });
    } catch (e:any) {
      next(e.message)
    }
  }

  public static async login(req: Request, res: Response,next:NextFunction) {
    try {
      const data = req.body;
      const login = await UserService.login(data);

      res.status(200).json({
        success: true,
        token: "abcdefg",
      });
    } catch (e) {
        next(e)
    }
  }
}

export default UserController;
