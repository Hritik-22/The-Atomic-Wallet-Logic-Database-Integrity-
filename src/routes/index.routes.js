import express from "express"
import userRoutes from "./user.routes.js"
import betRoutes from "./beting.routes.js"
const router = express.Router();

router.use("/user" , userRoutes)
router.use("/place-bet" ,betRoutes )


export default router;