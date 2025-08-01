import StudentModel from "../models/studentModel";

class Seed {
  public static seedData() {
    for (let i = 0; i < 50; i++) {
      let name = "Nishint" + i;
      let email = "Nishintgoyal@00" + i;
      StudentModel.insertOne({ name: name, email: email });
    }
  }
}

export default Seed