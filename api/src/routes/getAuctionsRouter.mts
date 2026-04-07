import { Router } from "express";
import { ItemModel } from "../models/itemSchema.mjs";

const router = Router();

router.get("/auctions", async (req, res) => {
  try {
    const auctions = await ItemModel.find().populate("userId", "username");
    res.json(auctions);
  } catch (error) {
    res.status(500).json({ message: "Kunde inte hämta auktioner" });
  }
});

export default router;
