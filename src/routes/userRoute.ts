import UserController from "../controllers/userController";
import { Router } from "express";

class UserRoutes {
  public static async allroutes() {
    const router = Router();

    router.post("/createUser", UserController.register);
    router.post("/loginUser", UserController.login);

    return router;
  }
}

export default UserRoutes;
