import mongoose from "mongoose";


const dbConnection = async()=>{
   try {

  await mongoose.connect(process.env.DB_URI);
    console.log("db connected");

   } catch (error) {
    console.error("DB connection error:", error);
    process.exit(1);
   }
};

export default dbConnection;