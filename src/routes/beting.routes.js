import express from "express"
import { placeBet } from "../controllers/bet.controllers.js";
const router = express.Router();

router.route("/").post(placeBet);

export default router;
