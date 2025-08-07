import express from "express";
import { registerUser } from "../controllers/userController.js";

const router = express.Router()

// Define routes for user operations

// Register a new user
router.post("/register", registerUser) 

export default router;