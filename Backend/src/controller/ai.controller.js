const aiService = require("../services/ai.service");

const getReview = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: "❌ Missing 'code' parameter" });
    }

    const response = await aiService(code);
    res.json({ review: response });
  } catch (error) {
    console.error("AI Controller Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { getReview };
