import ErrorHandler from "../utils/errorHandler.js";
import betModel from "../models/betting.model.js";
import userModel from "../models/user.model.js";
import mongoose from "mongoose";


export const createBet = async (id ,bettingAmt)=>{
      const session = await mongoose.startSession();
try {
  await session.startTransaction();

  // Read inside transaction
  const accountBlnc = await userModel.findById(id).session(session);

  if (!accountBlnc || accountBlnc.amount < bettingAmt) {
    throw new Error("Insufficient balance");
  }

  // Operation 1: Deduct balance
  accountBlnc.amount -= bettingAmt;
  await accountBlnc.save({ session });

  // Operation 2: Add bet history
  await betModel.findOneAndUpdate(
    { userId: id },
    { $push: { bettingHistory: { amt: Number(bettingAmt) } } },
    { new: true, upsert: true, session } 
  );

  await session.commitTransaction();
  return true;

} catch (err) {
  await session.abortTransaction();
  throw new ErrorHandler(err.message, 400);
} finally {
  session.endSession();
}

}