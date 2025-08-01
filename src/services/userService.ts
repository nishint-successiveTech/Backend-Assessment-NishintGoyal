import UserRepo from "../repositories/userRepository";
import IUser from "../interfaces/IUser";
import UserModel from "../models/userModel";

class UserService {
  public static async register(data: IUser) {
    return await UserRepo.register(data);
  }
  public static async login(data:IUser){
    const user=await UserModel.findOne({username:data.username});

    if(user){
        if(user.password==data.password){
            return user;
        }
    }

    throw "USER NOT EXIST"

  }
}

export default UserService;
