const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const dbPath = path.join(__dirname, "data.json");

/* GET player */
app.get("/player", (req, res) => {
    const data = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
    res.json(data);
});

/* SAVE player */
app.post("/player", (req, res) => {
    const { name } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({ message: "Invalid name" });
    }

    const data = { player: name.trim() };
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

    res.json({ message: "Saved", data });
});

app.listen(PORT, () => {
    console.log(`Server running → http://localhost:${PORT}`);
});
