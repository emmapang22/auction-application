import express from "express";
import type { LoginRequest } from "../models/requests/loginRequest.mjs";
import { loginUser } from "../controllers/loginController.mjs";
import jwt from "jsonwebtoken";

const loginRouter = express.Router();

loginRouter.post("/", async (req, res) => {
  try {
    const { username, password }: LoginRequest = req.body;

    const userDto = await loginUser({ username, password });

    if (userDto) {
      const token = jwt.sign(userDto, process.env.JWT_SECRET || "secret");
      const expires = new Date();
      expires.setHours(expires.getHours() + 1);

      res.cookie("login", token, { expires, httpOnly: true });

      return res.status(200).json(userDto);
    }

    res.status(400).json({ message: "Unable to login" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

export default loginRouter;
