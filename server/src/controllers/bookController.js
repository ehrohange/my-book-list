import { connection } from "../config/db.js";

// Controller functions for book operations

// Get all books for a specific user
export const getBooks = async (req, res) => {
    const user = req.params.user;
    if (!user) {
        return res.status(400).json({ error: 'User ID is required' });
    }
    try {
        const [rows] = await connection.query(`SELECT * FROM books WHERE user = ?`, [user]);
        res.json(rows);
    } catch (err) {
        console.error("Query error:", err);
        res.status(500).json({ error: 'Database query failed' });
    }
};


// Get a specific book by ID
export const getBookById = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ error: 'Book ID is required' });
    }
    try {
        const [rows] = await connection.query(`SELECT * FROM books WHERE id = ?`, [id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error("Query error:", err);
        res.status(500).json({ error: 'Database query failed' });
    }
};


// Create a new book listing for a user
export const createBookListing = async (req, res) => {
    const user = req.params.user;
    const { title, author, description, cover, status } = req.body;
    if (!user || !title || !author || !description || !cover || !status) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    try {
        const [result] = await connection.query(
            `INSERT INTO books (title, author, description, cover, status, user) VALUES (?, ?, ?, ?, ?, ?)`,
            [title, author, description, cover, status, user]
        );
        res.status(201).json({ id: result.insertId, user, title, author, description, cover, status });
    } catch (err) {
        console.error("Insert error:", err);
        res.status(500).json({ error: 'Failed to create book listing' });
    } 
}

// Update an existing book listing by ID
export const updateBookListing = async (req, res) => {
    const { id } = req.params;
    const { title, author, description, cover, status } = req.body;
    if (!id || !title || !author || !description || !cover || !status) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    try {
        const [result] = await connection.query(
            `UPDATE books SET title = ?, author = ?, description = ?, cover = ?, status = ? WHERE id = ?`,
            [title, author, description, cover, status, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json({ message: 'Book updated successfully' });
    } catch (err) {
        console.error("Update error:", err);
        res.status(500).json({ error: 'Failed to update book listing' });
    }
}

// Delete a book listing by ID
export const deleteBookListing = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ error: 'Book ID is required' });
    }
    try {
        const [result] = await connection.query(`DELETE FROM books WHERE id = ?`, [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json({ message: 'Book deleted successfully' });
    } catch (err) {
        console.error("Delete error:", err);
        res.status(500).json({ error: 'Failed to delete book listing' });
    }
}