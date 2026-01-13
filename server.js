const db = require("./db");

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("EETech API is running");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
