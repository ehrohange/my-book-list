import express from "express";
import { createBookListing, deleteBookListing, getBookById, getBooks, updateBookListing } from "../controllers/bookController.js";
import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router()

// Define routes for book operations

// Get all books for a specific user
router.get("/:user", authenticateUser, getBooks);

// Get a specific book by ID
router.get("/book/:id", authenticateUser, getBookById);

// Create a new book listing for a user
router.post("/create/:user", authenticateUser, createBookListing);

// Update an existing book listing by ID
router.put("/update/:id", authenticateUser, updateBookListing);

// Delete a book listing by ID
router.delete("/delete/:id", authenticateUser, deleteBookListing)

export default router;