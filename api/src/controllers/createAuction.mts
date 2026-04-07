import type { Request, Response } from "express";
import { ItemModel } from "../models/itemSchema.mjs";

export const createAuction = async (req, res) => {
  const { title, description, image, startingBid, startDate } = req.body;
  const userId = (req as any).user?.id;

  if (!userId) {
    return res.status(401).json({ message: "Ej inloggad" });
  }

  if (!title || !description || !image || !startingBid || !startDate) {
    return res.status(400).json({ message: "Det saknas något!" });
  }

  const itemData = {
    title,
    userId,
    startingBid,
    currentBid: startingBid,
    startDate: new Date(startDate),
    status: "active",
    description,
    image,
  };

  const item = await ItemModel.create(itemData);
  return res.status(201).json(item);
};
