const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is running");
});

app.get("/api/test", (req, res) => {
    res.json({ message: "Server works" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});