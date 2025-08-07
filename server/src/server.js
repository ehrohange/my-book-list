import express from 'express';
import cors from 'cors';
import { connection } from './config/db.js';
import bookRoutes from './routes/bookRoutes.js';
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());

app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

app.get('/', (_, res) => {
    const q = "SELECT * FROM books";
    connection.query(q, (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Database query failed' });
        }
        res.json(data);
    });
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})