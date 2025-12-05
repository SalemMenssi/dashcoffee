const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  image: { type: String },
});

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  items: [itemSchema],
});

const menuSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  categories: [categorySchema],
  theme: {
    primaryColor: { type: String, default: "#ffffff" },
    secondaryColor: { type: String, default: "#000000" },
  },
  logo: { type: String },
});

module.exports = mongoose.model("Menu", menuSchema);
