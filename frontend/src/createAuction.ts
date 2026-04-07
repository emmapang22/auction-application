const form = document.getElementById("auctionForm") as HTMLFormElement | null;
if (!form) throw new Error("Formuläret hittades inte.");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = (
    document.getElementById("title") as HTMLInputElement
  ).value.trim();
  const description = (
    document.getElementById("description") as HTMLTextAreaElement
  ).value.trim();
  const image = (
    document.getElementById("image") as HTMLInputElement
  ).value.trim();
  const startingBid = Number(
    (document.getElementById("startingBid") as HTMLInputElement).value,
  );
  const startDate = (
    document.getElementById("startDateTime") as HTMLInputElement
  ).value;

  if (!title || !description || !image || !startDate || isNaN(startingBid)) {
    alert("Fyll i alla fält först.");
    return;
  }

  const body = {
    title,
    description,
    image,
    startingBid,
    startDate,
  };

  try {
    const response = await fetch("http://localhost:3000/auctions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      const message = data?.message || response.statusText;
      alert("Kunde inte skapa auktionen: " + message);
      return;
    }

    const createdAuction = await response.json();
    alert("Auktion skapad!");
    console.log("Skapad auktion:", createdAuction);
    form.reset();
  } catch (error) {
    alert("Något gick fel vid anropet.");
    console.error(error);
  }
});
