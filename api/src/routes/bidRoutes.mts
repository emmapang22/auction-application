import { Router } from "express";
import { placeBid } from "../controllers/bidController.mjs";

const router = Router();

router.post("/bid", placeBid);

export default router;