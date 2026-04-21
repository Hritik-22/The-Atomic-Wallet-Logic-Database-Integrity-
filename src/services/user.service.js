import userModel from "../models/user.model.js";
import ErrorHandler from "../utils/errorHandler.js";

export const viewUsers = async () => {
  const users = await userModel.find();
  return users;
};

export const registerUser = async () => {
  const user = new userModel({
    name: "Ritik Dubey",
    amount: Number("100"),
  });

  let result = await user.save();


  if (!result) throw new ErrorHandler("something went wrong", 500);

  return result;
};
