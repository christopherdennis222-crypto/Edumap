require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const { topics, questions, diagnose } = require("./engine");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/health", (req, res) => {
  res.json({
    status: "running",
    application: "EduMap",
    engine: "diagnostic-engine-v1"
  });
});

app.get("/api/curriculum", (req, res) => {
  res.json({ topics, questions });
});

app.post("/api/diagnose", (req, res) => {
  const { answers } = req.body;

  if (!Array.isArray(answers)) {
    return res.status(400).json({
      error: "Please provide answers as an array."
    });
  }

  res.json(diagnose(answers));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`EduMap server running on port ${PORT}`);
});
