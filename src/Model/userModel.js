import mongoose from 'mongoose'


const userSchema = new mongoose.Schema({
    names:{
        type:String,
        required:[true,"write your name first"]
    },
    email:{
        type:String,
        reqiered:[true, "write your email first"],
        unique:[true, "email alredy exist"]
    },
    password:{
       type:String,
       required:[true, "write your password first"]

    },
    role:{
        type: String,
        enum:['client','provider','admin'],
        default:"client"
    },
    createdAt:{
        type:Date,
        defaulte: new Date(Date.now())
    }

})
const User = mongoose.model("User", userSchema)
export default User