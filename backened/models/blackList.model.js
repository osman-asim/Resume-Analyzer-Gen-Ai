import mongoose from "mongoose";
const blackList = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "token is required"],
    },
  },
  { timestamps: true },
);
export const BlackList = mongoose.model("BlackList", blackList);
