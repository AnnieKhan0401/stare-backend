import mongoose from "mongoose";
const emailValidator = {
  validator: (value) => {
    const re =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z]{2,})+$/;
    return re.test(value);
  },
  message: "Please enter a valid email",
};
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    validate: emailValidator,
  },
  password:{
    type:String,
    required:true,
  },
  role: {
    type: String,
    enum: ["dr", "patient", "assistant"],
    default: "patient",
  },
});

const User = mongoose.model("User", userSchema);
export default User;
