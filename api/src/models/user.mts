export type User = {
  _id?: string;
  username: string;
  email: string;
  passwordHash: string; //Eller?
  rating?: number;
  createdAt?: Date;
};
