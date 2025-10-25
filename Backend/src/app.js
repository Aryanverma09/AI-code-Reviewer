const express = require("express");
const cors = require("cors");
const aiRoute = require("./routes/ai.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/ai", aiRoute);

module.exports = app;
