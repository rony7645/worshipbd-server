const express = require("express");
const routes = require("./routes/routes");
const app = express();
const cors = require("cors");
const fs = require("fs");
app.use("/uploads", express.static("uploads"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

app.use("/api", routes);

// 404 | not found
app.use((req, res) => {
  res.status(404).json({ error: "404 | Not found" });
});

// error handling
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

module.exports = app;
