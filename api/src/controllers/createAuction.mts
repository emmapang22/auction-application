import type { Request, Response } from "express";
import { ItemModel } from "../models/itemSchema.mjs";
import type { CreateAuctionRequest } from "../models/createAuctionRequest.mjs";

export const createAuction = async (
  req: Request<{}, {}, CreateAuctionRequest>,
  res: Response,
) => {
  try {
    const { title, description, image, userId, startingBid, startDate } =
      req.body;

    if (
      !title ||
      !description ||
      !image ||
      !userId ||
      !startingBid ||
      !startDate
    ) {
      return res.status(400).json({ message: "Det saknas något!" });
    }

    const itemData: {
      title: string;
      userId: string;
      startingBid: number;
      currentBid: number;
      startDate: Date;
      status: "active";
      description: string;
      image: string;
    } = {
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
  } catch (error) {
    return res.status(500).json({ message: "Kunde inte skapa auktion!" });
  }
};
