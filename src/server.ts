import Database from "./config/db";
import { Application } from "express";
import Config from "./config/config";
import express from "express";
import StudentRoutes from "./routes/studentRoute";
import ErrorMiddleware from "./middleware/errorHandlerMiddleware";
import TokenChecker from "./middleware/tokenChecker";

class AppServer {
  public static app: Application=express();
  
  public static async run() {
    await this.connectDB();
    this.Listen();
    this.setUpRoutes();
    this.setUpMiddleware()
  }

  private static Listen() {
    this.app.listen(Config.PORT, () => {
      console.log("SERVER RUNNING ON PORT " + Config.PORT);
    });
  }

  private static async connectDB() {
    return await Database.connect();
  }

  private static async setUpRoutes() {
    this.app.get("/api/student",StudentRoutes.allroutes)
  }
  private static async setUpMiddleware(){
    this.app.use(ErrorMiddleware.errorHandler)
    this.app.use(TokenChecker.tokenChecker)
  }
}

export default AppServer;
