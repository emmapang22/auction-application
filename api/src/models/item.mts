import type { BidDto } from "./bidDto.mjs";

export type Item = {
  _id?: string;
  title: string;
  description: string;
  image: string;
  userId: string;
  startingBid: number;
  currentBid: number;
  highestBidId?: string;
  startDate: Date;
  status: "active" | "ended";
  bids: BidDto[];
};
