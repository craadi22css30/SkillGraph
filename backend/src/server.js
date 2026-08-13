const jobRoutes = require("./routes/jobRoutes");
require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });

const express = require("express");
const cors = require("cors");
const driver = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/jobs", jobRoutes);

app.get("/", (req, res) => {
  res.json({ message: "SkillGraph API is running" });
});

app.get("/api/health", async (req, res) => {
  try {
    const session = driver.session();
    const result = await session.run("RETURN 1 AS status");
    await session.close();

    res.json({
      success: true,
      database: "connected",
      status: result.records[0].get("status").toNumber()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      database: "connection failed",
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});