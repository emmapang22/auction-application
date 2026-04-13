import type { Item } from "../models/item";

export const createItemHtml = (item: Item) => {
  const itemContainer = document.getElementById("itemContainer");

  if (!itemContainer) return;

  itemContainer.innerHTML = "";

  const itemImageContainer = document.createElement("div");
  itemImageContainer.className = "itemImageContainer";

  const itemImage = document.createElement("img");
  itemImage.src = item.image;
  itemImage.alt = item.title;

  const itemTitle = document.createElement("h1");
  itemTitle.textContent = item.title;

  const itemDescription = document.createElement("p");
  itemDescription.textContent = item.description;

  itemImageContainer.appendChild(itemImage);
  itemContainer?.append(itemImageContainer, itemTitle, itemDescription);
};
