// Import the express
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
// Port that our server will run
const PORT = 5000;
const HOST = '0.0.0.0';

// 1. Middleware
// Allows the server to understand JSON data sent from frontend
app.use(express.json());
// Allows the server to serve the HTML/CSS/JS files
app.use(express.static('.'));

// 2. Database setup
const db = new sqlite3.Database('./Linkbin.db', (err) =>{
  if (err) console.error("Database error:", err.message);
  else console.log("Connected to the SQLite database.")
});

// Create table if it doesn't exist
db.run(`
  CREATE TABLE IF NOT EXISTS links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT,
    tag TEXT
  )  
`)

// 3. THE ROUTES (API)
// GET: Fetch all links from the database
app.get('/links', (req, res) =>{
  db.all("  SELECT * FROM links", [], (err, rows) => {
    if(err) {
    res.status(500).json({ error: err.message});
    return;
    }
    res.json(rows);
  });
});

// POST : add a new link to the database
app.post('/links', (req, res) => {
  const{ url, tag } = req.body;
  const sql = "INSERT INTO links (url, tag) VALUES(?, ?)";

  db.run(sql, [url, tag], function(err){
    if(err){
      res.status(500).json({ error:err.message });
      return;
    }
    //send back the ID of new item
    res.json({ id: this.lastID, url, tag});
  });
});


// DELETE : remove link

app.delete('/links/:id', (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM links WHERE id = ?", id, function(err){
    if(err) {
      res.status(500).json({ error:err.message });
      return;
    }
    res.json({ message:"Deleted", changes: this.changes });
  });
});

// 4. Start Server
app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`)
});
