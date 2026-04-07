import { Router } from "express";
import { createAuction } from "../controllers/createAuction.mjs";
import { authenticate } from "../middleware/authenticate.mjs";

const router = Router();

router.post("/auctions", authenticate, createAuction);

export default router;
