import UserModel from "../models/userModel";
import IUser from "../interfaces/IUser";

class UserRepo {
  public static async register(data: IUser) {
    return await UserModel.create(data);
  }
}

export default UserRepo;
