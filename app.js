const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Hello CI/CD!" });
});
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.get("/about", (req, res) => {
  res.json({ name: "ci-cd-practice", version: "1.0.0" });
});
const unused = 5;

module.exports = app;