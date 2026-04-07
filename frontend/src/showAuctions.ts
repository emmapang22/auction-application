import type { Item } from "./models/auctionItem";

const container = document.getElementById("auctionsContainer");
if (!container) throw new Error("Behållare för auktioner hittades inte.");

const containerElement = container as HTMLElement;

async function loadAuctions() {
  try {
    const response = await fetch("http://localhost:3000/auctions");
    if (!response.ok) {
      throw new Error("Kunde inte hämta auktioner");
    }

    const data = await response.json();

    const auctions = (data as Item[]).map((item) => ({
      ...item,
      startDate: new Date(item.startDate as unknown as string),
    }));

    renderAuctions(auctions);
  } catch (error) {
    console.error(error);
    containerElement.textContent = "Kunde inte ladda auktioner.";
  }
}

function renderAuctions(auctions: Item[]) {
  containerElement.innerHTML = "";

  if (auctions.length === 0) {
    containerElement.textContent = "Inga auktioner hittades.";
    return;
  }

  // Typningen är trasig, det här är en tillfälligt fusk
  auctions.forEach((auction) => {
    const owner =
      typeof auction.userId === "object" && auction.userId !== null
        ? (auction.userId as { username?: string }).username
        : auction.userId;

    const ownerText = owner || "Okänd användare";

    const date = new Date(auction.startDate).toLocaleString();

    const auctionElement = document.createElement("div");
    auctionElement.classList.add("auction");

    auctionElement.innerHTML = `
      <img src="${auction.image}" alt="${auction.title}">
      <h2>${auction.title}</h2>
      <p>${auction.description}</p>
      <p>Skapad av: @${ownerText}</p>
      <p>Startbud: ${auction.startingBid} kronor</p>
      <p>Högsta bud: ${auction.currentBid} kronor</p>
      <p>Startdatum: ${date}</p>
    `;

    containerElement.appendChild(auctionElement);
  });
}

loadAuctions();
