import StudentController from "../controllers/studentController";
import { Router } from "express";

class StudentRoutes {
  public static async allroutes() {
    const router = Router();

    router.post("/createStudent",StudentController.createStudent);
    router.get("/getAllStudent",StudentController.getAllStudent);
    router.get("/getStudent/:id",StudentController.getStudentById);
    router.put("/updateStudent",StudentController.updateStudentById);
    router.delete("/deleteStudent",StudentController.deleteStudentById)

    return router;
  }
}

export default StudentRoutes;
