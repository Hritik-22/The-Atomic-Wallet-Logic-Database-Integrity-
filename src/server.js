import dotenv from 'dotenv'
dotenv.config();
import app from "./app.js";

// Db connection -
import dbConnection from './config/db.js';
dbConnection();

const port =  process.env.PORT || 5000;


app.listen(port , ()=>{
    console.log(`server is running on the port ${port}`);
});
