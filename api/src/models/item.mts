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
  endDate: Date;
  status: "pending" | "active" | "ended";
};
