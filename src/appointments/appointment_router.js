import express from "express"
import {reqAppointment} from "./appointment_controller.js"
const appointmentRouter=express.Router();

appointmentRouter.post("create-appointment",reqAppointment);
export default appointmentRouter;