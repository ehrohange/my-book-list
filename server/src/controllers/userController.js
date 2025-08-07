import bcrypt from 'bcrypt';
import { connection } from '../config/db.js';

// Controller functions for user operations

// Register a new user
export const registerUser = async (req, res) => {
    const { email, firstname, lastname, password } = req.body;

    if (!email || !firstname || !lastname || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        // Check if the email already exists
        const [existingUsers] = await connection.query(
            `SELECT id FROM users WHERE email = ?`,
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({ message: 'Email already exists' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        if (!hashedPassword) {
            return res.status(500).json({ message: 'Failed to hash password' });
        }
        
        // Insert the new user
        const [result] = await connection.query(
            `INSERT INTO users (email, firstname, lastname, password) VALUES (?, ?, ?, ?)`,
            [email, firstname, lastname, hashedPassword]
        );

        res.status(201).json({ id: result.insertId, email, firstname, lastname });
    } catch (err) {
        console.error("Insert error:", err);
        res.status(500).json({ error: 'Failed to register user' });
    }
};
