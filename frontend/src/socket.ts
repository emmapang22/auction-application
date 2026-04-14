import "./style.css";
import { io } from "socket.io-client";
import type { Item } from "./models/item";
import { createAuctionCard } from "./utils/createAuctionCard";
import { createBidHtml } from "./utils/createBidHtml";
import { createBid, getSpecificItem } from "./service/itemService";
import { createItemHtml } from "./utils/createItemHtml";
import type { Bid } from "./models/bid";

export const socket = io("http://localhost:3000", { withCredentials: true });

socket.on("connect", () => {
  socket.on("auctionItems", async (items: Item[]) => {
    const auctionsContainer = document.getElementById("auctionsContainer");

    items.forEach((item) => {
      const auctionCard = createAuctionCard(item);
      auctionsContainer?.appendChild(auctionCard);
    });
  });
});

const itemId = localStorage.getItem("selectedItemId");

console.log("item id:", itemId);

if (itemId) {
  const item: Item = await getSpecificItem(itemId);
  createItemHtml(item);
}

socket.emit("joinRoom", itemId);

socket.on("bidHistory", (bids: Bid[]) => {
  console.log("bidhistory", bids);

  bids.forEach((bid) => {
    createBidHtml(bid);
  });
});

socket.on("newBid", (bid: Bid) => {
  createBidHtml(bid);
});

export const processForm = async (bidErrorMsg: HTMLElement, itemId: string) => {
  const theBid = (document.getElementById("bidInput") as HTMLInputElement)
    .value;

  if (!theBid) {
    return (bidErrorMsg.textContent =
      "Du måste skriva in ett värde för att lägga ett bud");
  }

  const userId = localStorage.getItem("userId");

  if (!userId) {
    return console.error("There is no user ID in localStorage");
  }

  const data = await createBid(itemId, userId, theBid);

  if (data.message) {
    return (bidErrorMsg.textContent = data.message);
  }

  const bid = {
    bidId: Date.now(),
    itemId: +itemId,
    userId: +userId,
    amount: +theBid,
    createdAt: new Date(),
  } satisfies Bid;

  socket.emit("createBid", bid, itemId);

  (document.getElementById("bidInput") as HTMLInputElement).value = "";
};
