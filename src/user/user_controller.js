import User from "../user/user_model.js";

export const signupUser = async (req, res) => {
  try {
    const { name, role, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res
        .status(400)
        .json({ message: "user with this email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      role,
      email,
      password: hashedPassword,
    });
    return res
      .status(200)
      .json({ message: "appointment request sent successfully ", appointment });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "internal server error" });
  }
};
