import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
 username:{
    type:String,
    requires:true
 },
 password:{
    type:String,
    requires:true
 }

});

const UserModel = mongoose.model("User", userSchema);

export default UserModel;
