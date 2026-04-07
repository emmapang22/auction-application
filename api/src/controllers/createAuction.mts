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

    const parsedStartDate = new Date(startDate);
    const parsedEndDate = new Date(Date.now() + 20000);

    const status = Date.now() < parsedStartDate.getTime() ? "pending" : "active";

    const itemData: {
      title: string;
      userId: string;
      startingBid: number;
      currentBid: number;
      startDate: Date;
      endDate: Date;
      status: "pending" | "active";
      description: string;
      image: string;
    } = {
      title,
      userId,
      startingBid,
      currentBid: startingBid,
      startDate: parsedStartDate,
      endDate: parsedEndDate,
      status,
      description,
      image,
    };

    const item = await ItemModel.create(itemData);

    return res.status(201).json(item);
  } catch (error) {
    return res.status(500).json({ message: "Kunde inte skapa auktion!" });
  }
};
