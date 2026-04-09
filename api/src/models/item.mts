import type { BidDto } from "./bidDto.mjs";
import type { UserDto } from "./userDto.mjs";

export type Item = {
  itemId: number;
  title: string;
  description: string;
  image: string;
  user: UserDto;
  startingBid: number;
  winnerUser?: UserDto;
  startDate: Date;
  endDate: Date;
  status: "pending" | "active" | "ended";
  bids: BidDto[];
};
