import express from "express";
import { loginUser } from "../controllers/authController.js";

const router = express.Router()

// Define routes for auth operations

// Login user
router.post("/login", loginUser) 

export default router;