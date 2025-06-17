import mongoose, { Mongoose } from "mongoose";

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoose database connected successfully");
        
    } catch(error){
        console.log(error);
        
    }
}
export default connectDB;