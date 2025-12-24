import sqlite3 from "sqlite3";
import { open } from "sqlite";

export const db = await open({
  filename: "users.db",
  driver: sqlite3.Database
});

// Create table if not exists
await db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT
  )
`);
