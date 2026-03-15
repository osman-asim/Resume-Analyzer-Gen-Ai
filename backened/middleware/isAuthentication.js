import jwt from "jsonwebtoken";
import { BlackList } from "../models/blackList.model.js";
// BlackList
export const isAuthentication=async(req,res,next)=>{
    try {
        const token=req.cookies.token;
        if(!token){
            return res.status(401).json({
                message:"you are not authenticated",
                success:false
            })
        }

        const blacklistedToken=await BlackList.findOne({token})
        if(blacklistedToken){
            return res.status(401).json({
                message:"you are not authenticated",
                success:false
            })
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        
        next();
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message:"Internal Server Error",
            success:false
        })
    }
}