import StudentModel from "../models/studentModel";
import IData from "../interfaces/IData";

class StudentRepository {
  public static async createStudent(data: IData) {
    return await StudentModel.create(data);
  }

  public static async getAllStudent(){
    return await StudentModel.find();
  }

  public static async getStudentById(id: String) {
    return await StudentModel.findById(id);
  }

  public static async updateStudentById(id:String,data:IData){
    const oldUser=await StudentModel.findById(id);
    const newUser={...oldUser,data}

    return await newUser
  }

  public static async deleteStudentById(id:String){
    const user=await StudentModel.findById(id);
    return await StudentModel.findByIdAndDelete(id);
  }

  public static async getStudentByAge(minAge:string,maxAge:string){
    
  }
}

export default StudentRepository;
