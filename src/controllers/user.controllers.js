
import asyncWrapper from "../middlewares/asyncWrapper.js";
import { viewUsers , registerUser} from "../services/user.service.js";

export const getAllUsers = asyncWrapper(async (req , res)=>{
    const users = await viewUsers();
    return  res.status(200).json({success:true , message:"fetched" , data:users});
});

export const createUser =  asyncWrapper(async (req,res)=>{
   const user =  await registerUser();
   console.log(user)
    return res.status(201).json({success : true , message : "user created" , data:user});
});
