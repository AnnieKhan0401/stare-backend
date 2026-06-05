import User from "../user/user_model.js";
import Appointment from "./appointment_model.js";

export const reqAppointment = async (req, res) => {
  try {
    const { userId } = req.user;
    const { drId, subjective, reports, age, medicalHistory, Notes } = req.body;
    const existingUser = await User.findById(userId);
    if (!existingUser) {
      return res
        .status(400)
        .json({ message: "patient not found,signup to create account" });
    }
    const appointment = await Appointment.create({
      drId,
      subjective,
      reports,
      age,
      medicalHistory,
      Notes,
    });
    return res
      .status(200)
      .json({ message: "appointment request sent successfully ", appointment });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export const getAllAppointmentRequests = async (req, res) => {
  try {
    const allReqs = await Appointment.find();
    if (!allReqs) {
      return res.status(400).json({ message: "no reqs found" });
    }
    return res.status(200).json({ messsage: "all reqs", allReqs });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export const approvePateientReq = async (req, res) => {
  try {
    const {appointmentId,time,status}=req.body
    if(status==="approved"&&!time){
  return res.status(400).json({message:"time is required"})
    }
 


       const appointment = await Appointment.findByIdAndUpdate(
   appointmentId,
      {
    time,status
      },
      { new: true, runValidators: true }
    ).populate("departmentId");


  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
