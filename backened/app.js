import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import { dbconnect } from "./database/db.js";
import userroute from "./routers/user.route.js"

const app=express();
dotenv.config();
import cors from "cors"
import { errorHandler } from "./middleware/errorHandler.js";
import { interviewRoute } from "./routers/inteview.route.js";
import cookieParser from "cookie-parser";
dbconnect();

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())



const cookieOption = {
    origin: "http://localhost:5173",
    credentials: true

}
app.use(cors(cookieOption))
app.use("/api/v1/user",userroute)
app.use("/api/v1/interview", interviewRoute);
app.get("/",(req,res)=>{                
    res.send("hello from backend")
})
app.use(errorHandler);
const PORT =5000;
app.listen(PORT,()=>{
    console.log(`app is running on port ${PORT}`)
})

