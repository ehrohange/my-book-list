import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.password,
    database: "mybooklist",
});
