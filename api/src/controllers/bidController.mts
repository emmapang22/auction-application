import type { BidDto } from "../models/bidDto.mjs";
import { Bid } from "../models/bidSchema.mjs";
import { ItemModel } from "../models/itemSchema.mjs";
import { minimumBidOffer } from "../utils/minimumbidOffer.mjs";

export const getItem = async (id: string) => {
  return await ItemModel.findOne({ itemId: +id });
};

export const createBid = async (bid: BidDto) => {
  const newBid: BidDto = {
    itemId: bid.itemId,
    userId: bid.userId,
    amount: bid.amount,
    createdAt: new Date(),
  };

  const auction = await ItemModel.findOne({ itemId: bid.itemId });

  if (!auction) {
    throw new Error("Hittade ingen auktion med det angivna id");
  }

  const currentBid = auction.currentBid;

  minimumBidOffer(currentBid, bid.amount);

  const createdBid = await Bid.create(newBid);

  return {
    itemId: createdBid.itemId.toString(),
    userId: createdBid.userId.toString(),
    amount: createdBid.amount,
    createdAt: createdBid.createdAt,
  } satisfies BidDto;
};
