require('dotenv').config(); // Load the secrets from .env
const express = require('express');
const { Pool } = require('pg'); // Load the Postgres library
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('.'));

// 1. CONNECT TO NEON (The Cloud DB)
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false // Required for secure cloud connections
    }
});

// 2. CREATE TABLE
// We use "SERIAL" (Postgres) instead of "AUTOINCREMENT" (SQLite)
pool.query(`
    CREATE TABLE IF NOT EXISTS links (
        id SERIAL PRIMARY KEY,
        url TEXT,
        tag TEXT
    )
`, (err, res) => {
    if (err) console.error("Error creating table:", err);
    else console.log("Connected to Neon DB and Table verified.");
});

// 3. THE ROUTES

// GET all links
app.get('/links', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM links');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST a new link
app.post('/links', async (req, res) => {
    const { url, tag } = req.body;
    try {
        // Postgres uses $1, $2 for safety placeholders
        const result = await pool.query(
            'INSERT INTO links (url, tag) VALUES ($1, $2) RETURNING *',
            [url, tag]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE a link
app.delete('/links/:id', async (req, res) => {
    const id = req.params.id;
    try {
        await pool.query('DELETE FROM links WHERE id = $1', [id]);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 4. Start Server

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
