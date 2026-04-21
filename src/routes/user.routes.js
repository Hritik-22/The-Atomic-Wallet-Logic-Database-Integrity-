import express from "express"
import { createUser, getAllUsers } from "../controllers/user.controllers.js";

const router = express.Router();

router.route("/").get(getAllUsers).post(createUser);

export default router;
