export type ItemDTO = {
  _id: string;
  title: string;
  description: string;
  image: string;
  userId: {
    _id: string;
    username: string;
  };
  startingBid: number;
  currentBid: number;
  highestBidId?: string | null;
  startDate: string;
  status: "active" | "ended";
};
