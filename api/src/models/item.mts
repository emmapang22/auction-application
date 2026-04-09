import type { BidDto } from "./bidDto.mjs";

export type Item = {
  _id?: string;
  title: string;
  description: string;
  image: string;
  userId: string;
  startingBid: number;
  startDate: Date;
  endDate: Date;
  status: "pending" | "active" | "ended";
  bids: BidDto[];
};
