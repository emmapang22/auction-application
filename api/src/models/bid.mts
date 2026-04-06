export type Bid = {
  _id?: string;
  itemId: string;
  userId: string;
  amount: number;
  createdAt?: Date;
};
