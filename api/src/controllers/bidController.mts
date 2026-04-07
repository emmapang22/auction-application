import type { Request, Response } from "express";
import { ItemModel } from "../models/itemSchema.mjs";
import { Bid } from "../models/bidSchema.mjs";

export const placeBid = async (req: Request, res: Response) => {
    try {
        const { itemId, userId, amount } = req.body;

        if (!itemId || !userId || !amount) {
            return res.status(400).json({ message: "Saknar data" });
        }

        const item = await ItemModel.findById(itemId);

        if (!item) {
            return res.status(400).json({message: "Auktion finns ej"});
        }

        if (item.status !== "active") {
            return res.status(400).json({message: "Auktion ej aktiv"});
        }

          if (item.userId.toString() === userId) {
            return res.status(400).json({message: "Kan ej buda på egen auktion"});
        }

          if (amount <= item.currentBid) {
            return res.status(400).json({message: "Budet måste vara högre"});
        }

        const bid = await Bid.create({
            itemId,
            userId,
            amount,
        });

        item.currentBid = amount;
        item.highestBidId = bid._id;

        // Startar om timern
        item.endDate = new Date(Date.now() + 20000);

        await item.save();

        return res.status(201).json({
            message: "Bud lagt",
            bid,
            item,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Kunde inte lägga bud"});
    } 
};