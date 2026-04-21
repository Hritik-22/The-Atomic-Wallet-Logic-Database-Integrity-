import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required:true,
    },
    amount: {
    type: Number,
    required: true,
  },



},{timestamps:true});


const userModel = mongoose.model("users" , userSchema);

export default userModel;