import mongoose from "mongoose";

const betSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    unique:true
  },

  bettingHistory: [
    {
      amt: {
        type: Number,
        required: true,
      },
    },
    { timestamps: true },
  ],
});

const betModel = mongoose.model("bets", betSchema);

export default betModel;
