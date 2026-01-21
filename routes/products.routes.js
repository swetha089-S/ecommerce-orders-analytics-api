const express = require("express");
const router = express.Router();
const { readDB } = require("../utils");

router.get("/", (req, res) => {
  const db = readDB();
  res.json(db.products);
});

module.exports = router;
