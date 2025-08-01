import StudentRepository from "../repositories/studentRepository";
import IData from "../interfaces/IData";

class StudentService{
    public static async createStudent(data: IData) {
    return await StudentRepository.createStudent(data);
  }
  public static async getAllStudent(){
    return await StudentRepository.getAllStudent();
  }
  public static async getStudentById(id: String) {
    return await StudentRepository.getStudentById(id);
  }
  public static async updateStudentById(id:String,data:IData){
    return await StudentRepository.updateStudentById(id,data);
  }

  public static async deleteStudentById(id:String){
    return await StudentRepository.deleteStudentById(id);
  }
  public static async getStudentByAge(minAge:string,maxAge:string){
    
  }
}

export default StudentService