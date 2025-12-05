const mongoose = require("mongoose");

const tableSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: {
    type: String,
    enum: ["Free", "Occupied", "Reserved"],
    default: "Free",
  },
  menu: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Menu",
  },
  server: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Server",
  },
});

module.exports = mongoose.model("Table", tableSchema);
