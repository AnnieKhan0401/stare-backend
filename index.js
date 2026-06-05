import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import appointmentRouter from "./src/appointments/appointment_router.js";
import userRouter from "./src/user/user_router.js";
import express from "express";
import cors from "cors";

dotenv.config();

connectDB();

const app = express();

const corsOptions = {
  optionsSuccessStatus: 204,
  preflightContinue: false,
  methods: "GET, POST",
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("api/appointment", appointmentRouter);
app.use("api/user", userRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
