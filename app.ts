import express from "express";
import dotenv from "dotenv";
import { authMiddleware } from "./src/middlewares/authMiddleware.js";
import authRouter from "./src/routes/auth.js";
dotenv.config();
const app = express();
app.use(express.json());

app.use("/auth", authRouter);

app.get("/me", authMiddleware, (req, res) => {
  res.json({ userId: req.user.id });
});

export default app;