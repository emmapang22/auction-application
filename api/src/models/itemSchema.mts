import mongoose from "mongoose";
import { bidSchema } from "./bidSchema.mjs";

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  startingBid: { type: Number, required: true },
  currentBid: { type: Number, required: true, default: 0 },
  highestBidId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bid",
    required: false,
    default: null,
  },
  startDate: { type: Date, required: true },
  status: {
    type: String,
    enum: ["active", "ended"],
    required: true,
    default: "active",
  },
  bids: [bidSchema],
});

export const ItemModel = mongoose.model("Item", itemSchema);
