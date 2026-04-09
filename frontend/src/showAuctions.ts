import type { ItemDTO } from "./models/itemDTO";

type ItemUI = Omit<ItemDTO, "startDate"> & {
  startDate: Date;
};

const container = document.getElementById("auctionsContainer");
if (!container) throw new Error("Behållare för auktioner hittades inte.");

const containerElement = container as HTMLElement;

async function loadAuctions() {
  try {
    const response = await fetch("http://localhost:3000/auctions", {
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Kunde inte hämta auktioner");
    }

    const data = await response.json();

    const auctions: ItemUI[] = (data as ItemDTO[]).map((item) => ({
      ...item,
      startDate: new Date(item.startDate),
    }));

    renderAuctions(auctions);
  } catch (error) {
    console.error(error);
    containerElement.textContent = "Kunde inte ladda auktioner.";
  }
}

function renderAuctions(auctions: ItemUI[]) {
  containerElement.innerHTML = "";

  if (auctions.length === 0) {
    containerElement.textContent = "Inga auktioner hittades.";
    return;
  }

  auctions.forEach((auction) => {
    const date = auction.startDate.toLocaleString();

    const auctionElement = document.createElement("div");
    auctionElement.classList.add("auction");

    auctionElement.innerHTML = `
      <img src="${auction.image}" alt="${auction.title}">
      <h2>${auction.title}</h2>
      <p>${auction.description}</p>
      <p>Skapad av: @${auction.userId.username}</p>
      <p>Startbud: ${auction.startingBid} kronor</p>
      <p>Högsta bud: ${auction.currentBid} kronor</p>
      <p>Startdatum: ${date}</p>
    `;

    containerElement.appendChild(auctionElement);
  });
}

loadAuctions();
