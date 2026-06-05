import mongoose from "mongoose";

const appointmentsSchema = new mongoose.Schema({
  PatientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  drId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  reports: {
    type: String,
    default: "",
  },
  age: {
    type: Number,
    required: true,
  },
  medicalHistory: {
    type: String,
    default: "",
  },
  notes: {
    type: String,
    default: "",
  },
  time:{
    type:Date,
  },
  status:{
    enum:["approved","pending","rejected"] ,default:"pending" }
});

const Appointment = mongoose.model("Appointment", appointmentsSchema);
export default Appointment;
