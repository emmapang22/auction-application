import "./style.css";
import { io } from "socket.io-client";
import type { Item } from "./models/item";
import { createAuctionCard } from "./utils/createAuctionCard";
import { createBidHtml } from "./utils/createBidHtml";
import { getSpecificItem } from "./service/itemService";
import { createItemHtml } from "./utils/createItemHtml";
import type { Bid } from "./models/bid";

const socket = io("http://localhost:3000", { withCredentials: true });

socket.on("connect", () => {
  socket.on("auctionItems", async (items: Item[]) => {
    const auctionsContainer = document.getElementById("auctionsContainer");

    // const auctions: Item[] = await getAllAuctions();

    items.forEach((item) => {
      socket.emit("joinRoom", itemId);
      const auctionCard = createAuctionCard(item);
      auctionsContainer?.appendChild(auctionCard);
    });
  });
});

socket.on("bidHistory", (bids: Bid[]) => {
  console.log("bidhistory", bids);

  bids.forEach((bid) => {
    createBidHtml(bid);
  });
});

const itemId = localStorage.getItem("selectedItemId");

console.log("item id:", itemId);

if (itemId) {
  const item: Item = await getSpecificItem(itemId);
  createItemHtml(item);
}
