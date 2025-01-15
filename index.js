const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const cors = require("cors");

const app = express();
const port = 4000;


const dbPath = path.join(__dirname, "database", "dua_main.sqlite");


const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
    return;
  }
  console.log("Connected to the database.");
});

app.use(cors());


app.get("/categories", (req, res) => {
  const query = "SELECT id, cat_name_en, cat_id, no_of_subcat FROM category";
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error("Error fetching categories:", err.message);
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});


app.get("/subcategories", (req, res) => {
  const query =
    "SELECT id, subcat_id, cat_id, subcat_name_en FROM sub_category";
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error("Error fetching subcategories:", err.message);
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});


app.get("/dua", (req, res) => {
  const query =
    "SELECT id, cat_id, subcat_id, dua_id,dua_name_bn,dua_name_en,top_bn,top_en,dua_arabic,dua_indopak,clean_arabic,transliteration_bn,transliteration_en,translation_bn,translation_en,bottom_bn,bottom_en,refference_bn,refference_en,audio  FROM dua";
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error("Error fetching subcategories:", err.message);
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});



app.use((req, res) => {
  res.status(404).send("Sorry, that route does not exist.");
});


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
