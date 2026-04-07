import { config } from "dotenv";
import express, { json } from "express";
import mongoose from "mongoose";
import { createServer } from "node:http";
import registerRouter from "./routes/register.mjs";
import cors from "cors";
import cookieParser from "cookie-parser";
import loginRouter from "./routes/loginRouter.mjs";

config();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URI;

if (!MONGO_URL) {
  throw new Error("Could not find connection string in the env file");
}

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(json());
app.use(cookieParser());

app.use("/login", loginRouter);

const server = createServer(app);

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json());
app.use("/register", registerRouter);

server.listen(PORT, async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("API is running on port:", PORT);
  } catch (error) {
    console.error("Could not connect to the database:", error);
  }
});
