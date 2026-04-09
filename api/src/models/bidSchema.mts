import mongoose, { type InferSchemaType } from "mongoose";
import type { BidDto } from "./bidDto.mjs";
import { userSchema } from "./userSchema.mjs";

export const bidSchema = new mongoose.Schema({
  bidId: { type: Number, required: true },
  itemId: { type: Number, required: true },
  user: { type: userSchema, required: true },
  amount: { type: Number, required: true },
  createdAt: { type: Date, required: true, default: Date.now },
});

export const Bid = mongoose.model("Bid", bidSchema);

export type BidType = InferSchemaType<typeof bidSchema>;

export const convertBidToDto = (bid: BidType): BidDto => {
  return {
    bidId: bid.bidId,
    itemId: bid.itemId,
    user: bid.user,
    amount: bid.amount,
    createdAt: bid.createdAt,
  } satisfies BidDto;
};
