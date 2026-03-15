import mongoose, { Mongoose } from "mongoose";
import dotenv from "dotenv"

dotenv.config();

export const dbconnect=async()=>{
    await mongoose.connect(process.env.MONGODB_URL).then(
     console.log("connected to mongoose database")   
    )

}