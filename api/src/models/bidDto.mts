import type { UserDto } from "./userDto.mjs";

export type BidDto = {
  bidId: number;
  itemId: number;
  user: UserDto;
  amount: number;
  createdAt: Date;
};
