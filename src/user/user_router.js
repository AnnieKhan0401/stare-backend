import express from "express"
import {signupUser} from "./user_controller.js"
const userRouter=express.Router();

userRouter.post("create-user",signupUser);
export default userRouter;//