import { ItemModel } from "../models/itemSchema.mjs";
import { Bid } from "../models/bidSchema.mjs";
import type { BidDto } from "../models/bidDto.mjs";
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

  if (auction.status !== "active") {
    throw new Error("Auktion ej aktiv");
  }

  if (auction.userId.toString() === bid.userId) {
    throw new Error("Kan ej buda på egen auktion");
  }

  const latestBid = auction.bids[auction.bids.length - 1];

  if (latestBid) {
    const currentBid = latestBid.amount;

    minimumBidOffer(currentBid, bid.amount);
  }

  const createdBid = await Bid.create(newBid);

  // Startar om timern
  auction.endDate = new Date(Date.now() + 20000);

  await auction.save();

  return {
    itemId: createdBid.itemId.toString(),
    userId: createdBid.userId.toString(),
    amount: createdBid.amount,
    createdAt: createdBid.createdAt,
  } satisfies BidDto;
};
