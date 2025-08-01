import StudentService from "../services/studentService";
import IData from "../interfaces/IData";
import { NextFunction, Request,Response} from "express";
import { get } from "axios";

class StudentController {
  public static async createStudent(req:Request,res:Response,next:NextFunction) {
    try {
      const create=await StudentService.createStudent(req.body);
      res.status(200).json({
        success:true,
        data:create
      })
    } 
    catch (error:any) {
        console.log(error.message)
    }
  }

  public static async getAllStudent(req:Request,res:Response,next:NextFunction) {
    try {
      const getAll=await StudentService.getAllStudent();
      res.status(200).json({
        success:true,
        data:getAll
      })

    } catch (error:any) {
         console.log(error.message)
    }
  }

  public static async getStudentById(req:Request,res:Response,next:NextFunction) {
    try {
        const id=req.params["id"];
      const student=await StudentService.getStudentById(id);
       res.status(200).json({
        success:true,
        data:student

    })} catch (error:any) {
        console.log(error.message)
    }
  }

  public static async updateStudentById(req:Request,res:Response,next:NextFunction) {
    try {
        const id=req.params["id"];
        const data=req.body
      const updated=await StudentService.updateStudentById(id, data);
       res.status(200).json({
        success:true,
        data:updated
    })} catch (error:any) {
        console.log(error.message)
    }
  }

  public static async deleteStudentById(req:Request,res:Response,next:NextFunction) {
    try {
      const id=req.params["id"];
      const del=await StudentService.deleteStudentById(id);
       res.status(200).json({
        success:true,
        data:del
    })} catch (error:any) {
        console.log(error)
    }
  }

  public static async getStudentByAge(req:Request,res:Response,next:NextFunction) {}
}

export default StudentController;
