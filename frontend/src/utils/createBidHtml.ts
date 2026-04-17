import type { Bid } from "../models/bid";
import { getUser } from "../service/userService";

export const createBidHtml = async (bid: Bid) => {
  const bidHistory = document.getElementById("bidHistory") as HTMLElement;

  const bidTable = document.getElementById("bidHistoryTable") as HTMLElement;

  const tableRow = document.createElement("tr");

  const amountData = document.createElement("td");
  amountData.textContent = `${bid.amount} kr`;

  const user = await getUser(bid.userId.toString());

  const bidUserData = document.createElement("td");
  bidUserData.textContent = `@${user.username}`;

  const time = new Date(bid.createdAt);

  const formattedDate = time.toLocaleString("sv-SE", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const timestampData = document.createElement("td");
  timestampData.textContent = `${formattedDate}`;

  tableRow.append(amountData, bidUserData, timestampData);
  bidTable?.insertBefore(tableRow, bidTable.children[1]);
  bidHistory?.append(bidTable);
};
