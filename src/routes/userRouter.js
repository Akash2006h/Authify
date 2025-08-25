import express from "express";
import { addUser } from "../authCountroller/userAdd.js"
import { loginUser } from "../authCountroller/loginUser.js";
import { deleteUser } from "../authCountroller/deleteUser.js";
import { getProfile } from "../authCountroller/profile.js";
import { authMiddleware } from "../middleware/authMIddleware.js";
const router = express.Router()

router.post('/register', addUser);
router.post('/login', loginUser);
router.delete('/:id', deleteUser)
router.get("/profile", authMiddleware, getProfile)
export default router;