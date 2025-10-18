const express = require("express");
const bodyParser = require("body-parser");

const app = express();
require("./db/connection");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.json());

// Telemetry route
const Telemetry = require("./models/Telemetry");

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(5000, () => {
  console.log(`server is running in 5000`);
});

// GET /telemetry?limit=100
app.get("/telemetry", async (req, res) => {
  try {
    const limit = 1;
    const docs = await Telemetry.find()
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean();
    res.json({ count: docs.length, data: docs });
  } catch (err) {
    console.error("Failed to fetch telemetry", err);
    res.status(500).json({ error: "Failed to fetch telemetry" });
  }
});

app.get("/telemetry/:deviceId", async (req, res) => {
  try {
    const { deviceId } = req.params;

    const docs = await Telemetry.find({ deviceId })
      .sort({ timestamp: -1 })
      .lean();

    if (docs.length === 0) {
      return res.status(404).json({ error: "Device not found" });
    }

    res.json({ count: docs.length, data: docs });
  } catch (err) {
    console.error("Failed to fetch telemetry for device", err);
    res.status(500).json({ error: "Failed to fetch telemetry for device" });
  }
});

app.get("/companyName", async (req, res) => {
  try {
    const docs = await Telemetry.find().distinct("company");
    res.json({ count: docs.length, data: docs });
  } catch (err) {
    console.error("Failed to fetch company names", err);
    res.status(500).json({ error: "Failed to fetch company names" });
  }
});
