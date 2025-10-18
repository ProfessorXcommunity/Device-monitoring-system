const mongoose = require("mongoose");
var MongoClient = require("mongodb").MongoClient;
var db = mongoose.connection;
const DB =
  "mongodb+srv://arijitkumar2912:telem1234$@telem.ewaybqu.mongodb.net/telemetry_database?retryWrites=true&w=majority";
mongoose
  .connect(DB)
  .then(() => {
    console.log("our connection is successful");
  })
  .catch((err) => console.log("connection is failed"));

db.on("error", function (err) {
  console.log("mongo connection error", err);
});

db.once("open", function () {
  console.log("mongo connected.");
});
