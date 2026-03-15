import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
// cookieParser
// JsonWebTokenError
export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }
    const existinguser = await User.findOne({ email, name });
    if (existinguser) {
      return res.status(400).json({
        message: "user already exist",
        success: false,
      });
    }
    const hashpassowrd = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashpassowrd,
      role,
      // category
    });

    return res.status(200).json({
      message: "user created successfullly",
      success: true,
    });
  } catch (error) {
    next(error);
  }
};
//LOGIN
export const login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "user not exist",
        success: false,
      });
    }

    const comparepassowrd = await bcrypt.compare(password, user.password);

    if (!comparepassowrd) {
      return res.status(400).json({
        message: " password incorrect",
        success: false,
      });
    }
    if (role != user.role) {
      return res.status(400).json({
        message: "role is incorrect ",
        success: false,
      });
    }

    await user.save();

    let USER = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const tokendata = {
      userid: user._id,
    };

    const token = jwt.sign(tokendata, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        sameSite: "strict",
        httpOnly: true,
      })
      .json({
        message: "user login successfullly",
        USER,
        success: true,
      });
  } catch (error) {
    next(error);
    console.log(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      await BlackList.create({ token });
    }
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "user logout successfullly",
      success: true,
    });
  } catch (error) {
    next(error);
    console.log(error);
  }
};


export const getme=async(req,res,next)=>{
    try {
        const user = await User.findById(req.user.userid).select("-password");
        return res.status(200).json({
            user,
            success:true
        })
    } catch (error) {
        next(error);
        console.log(error);
    }
}