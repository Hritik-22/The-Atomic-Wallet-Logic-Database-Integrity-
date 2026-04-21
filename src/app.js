import express from "express";
import errorHandler from "./middlewares/errorMessage.js";

const app = express();
app.use(express.json());

import routes from "./routes/index.routes.js";

app.use("/api/v1/" , routes)



app.use(errorHandler)

export default app;