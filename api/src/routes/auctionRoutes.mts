import { Router } from "express";
import { createAuction } from "../controllers/createAuction.mjs";

const router = Router();

router.post("/auctions", createAuction);

export default router;
