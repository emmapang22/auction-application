import { config } from "dotenv";
import express, { json } from "express";
import mongoose from "mongoose";
import { createServer } from "node:http";
import registerRouter from "./routes/register.mjs";
import cors from "cors";
import cookieParser from "cookie-parser";
import loginRouter from "./routes/loginRouter.mjs";
import auctionRoutes from "./routes/auctionRoutes.mjs";
import getAuctionsRouter from "./routes/getAuctionsRouter.mjs"; // Lägg till denna import
import { startAuctionTimer } from "./utils/auctionTimer.mjs";
import bidRoutes from "./routes/bidRoutes.mjs";

config();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  throw new Error("Hittade ingen anslutningssträng i din env-fil.");
}

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(bidRoutes);

const server = createServer(app);

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use("/register", registerRouter);
app.use("/login", loginRouter);
app.use(getAuctionsRouter); // Lägg till denna användning
app.use(auctionRoutes);

const server = createServer(app);

server.listen(PORT, async () => {
  try {
    await mongoose.connect(MONGO_URL);
    startAuctionTimer();
    console.log("API:et rullar på port:", PORT);
  } catch (error) {
    console.error("Kunde inte ansluta till databasen:", error);
  }
});
