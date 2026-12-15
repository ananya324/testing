const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Hello from auto deploy!" });
});
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.get("/about", (req, res) => {
  res.json({ name: "ci-cd-practice", version: "1.0.0" });
});
app.get("/untested", (req, res) => {
  res.json({ secret: "no test for me" });
});
//we crazy

module.exports = app;