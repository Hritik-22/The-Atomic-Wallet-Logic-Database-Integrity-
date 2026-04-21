import asyncWrapper from "../middlewares/asyncWrapper.js";
import { createBet } from "../services/bet.service.js";
import ErrorHandler from "../utils/errorHandler.js";


export const placeBet = asyncWrapper(async (req, res, next) => {
    if (!req.body || !req.body?.id || !req.body?.bettingAmt) return next(new ErrorHandler("all feilds are required.", 400));
    const { id, bettingAmt } = req.body;
const bet = await createBet(id , bettingAmt);
if(bet)return res.status(200).json({success: true, message: "bet placed successfully"});
});
