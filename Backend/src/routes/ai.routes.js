const express = require("express");
const { getReview } = require("../controller/ai.controller");

const router = express.Router();

// ✅ Only one function — no extra callback
router.post("/get-review", getReview);

module.exports = router;
