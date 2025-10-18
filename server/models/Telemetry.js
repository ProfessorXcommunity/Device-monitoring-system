const mongoose = require("mongoose");

const slowQuerySchema = new mongoose.Schema(
  {
    query_id: {
      type: String,
      required: true,
    },
    query_text: {
      type: String,
      required: true,
    },
    execution_time_ms: {
      type: Number,
      required: true,
    },
    timestamp: {
      type: Date,
      required: true,
    },
  },
  { _id: false }
);

const databaseMetricsSchema = new mongoose.Schema(
  {
    total_db_connections: {
      type: Number,
      required: true,
    },
    slow_queries_count: {
      type: Number,
      required: true,
    },
    slow_queries: [slowQuerySchema],
  },
  { _id: false }
);

const featuresSchema = new mongoose.Schema(
  {
    database_metrics: {
      type: databaseMetricsSchema,
      required: true,
    },
  },
  { _id: false }
);

const telemetryDeviceSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      index: true,
    },
    deviceName: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    data_date: {
      type: Date,
      required: true,
      index: true,
    },
    recorded_at: {
      type: Date,
      required: true,
      default: Date.now,
    },
    features: {
      type: featuresSchema,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "firewall",
  }
);

// Compound index for querying by deviceId and date range
telemetryDeviceSchema.index({ deviceId: 1, data_date: -1 });

// Index for querying by company
telemetryDeviceSchema.index({ company: 1 });

const TelemetryDevice = mongoose.model(
  "TelemetryDevice",
  telemetryDeviceSchema
);

module.exports = TelemetryDevice;
