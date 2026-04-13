import type { Bid } from "../models/bid";

export const createBidHtml = (bid: Bid) => {
  const itemContainer = document.getElementById("itemContainer");

  const user = document.createElement("p");
  user.textContent = `${bid.amount}`;

  itemContainer?.append(user);
};
