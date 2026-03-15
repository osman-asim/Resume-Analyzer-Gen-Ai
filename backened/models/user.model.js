import mongoose from "mongoose";

const user_Schema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    }, role: {
        type: String,

        enum: ["student", "teacher", "admin"],
        required: true
    },
    category: [
        {
            name: { type: String },
            quantity: [{
                 num: { type: Number }
                 }]

        }
    ]
})
const User = mongoose.model("User", user_Schema)
export default User