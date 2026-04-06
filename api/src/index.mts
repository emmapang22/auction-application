import { config } from "dotenv";
import express from "express";
import mongoose from "mongoose";
import { createServer } from "node:http";
import auctionRoutes from "./routes/auctionRoutes.mjs";

config();

const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  throw new Error("Hittade ingen anslutningssträng i din env-fil.");
}

const app = express();

app.use(express.json());
app.use(auctionRoutes);

const server = createServer(app);

server.listen(PORT, async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("API:et rullar på port:", PORT);
  } catch (error) {
    console.error("Kunde inte ansluta till databasen:", error);
  }
});
