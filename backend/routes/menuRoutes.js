const express = require("express");
const router = express.Router();
const Menu = require("../models/Menu");
const qrcode = require("qrcode");

// Create Menu
router.post("/", async (req, res) => {
  const { name, description, categories, theme, logo } = req.body;
  const menu = await Menu.create({
    name,
    description,
    categories,
    theme,
    logo,
  });

  if (menu) {
    res.status(201).json(menu);
  } else {
    res.status(400).json({ message: "Invalid menu data" });
  }
});

// Get all menus
router.get("/", async (req, res) => {
  const menus = await Menu.find({});
  res.json(menus);
});

// Get menu by ID
router.get("/:id", async (req, res) => {
  const menu = await Menu.findById(req.params.id);
  if (menu) {
    res.json(menu);
  } else {
    res.status(404).json({ message: "Menu not found" });
  }
});

// Update Menu
router.put("/:id", async (req, res) => {
  const { name, description, categories, theme, logo } = req.body;
  const menu = await Menu.findById(req.params.id);

  if (menu) {
    menu.name = name;
    menu.description = description;
    menu.categories = categories;
    menu.theme = theme;
    menu.logo = logo;
    const updatedMenu = await menu.save();
    res.json(updatedMenu);
  } else {
    res.status(404).json({ message: "Menu not found" });
  }
});

// Delete Menu
router.delete("/:id", async (req, res) => {
  const menu = await Menu.findById(req.params.id);
  if (menu) {
    await menu.remove();
    res.json({ message: "Menu removed" });
  } else {
    res.status(404).json({ message: "Menu not found" });
  }
});

// Generate QR Code
router.get("/:id/qrcode", async (req, res) => {
  const url = `${req.protocol}://${req.get("host")}/menu/${req.params.id}`;
  try {
    const qrCode = await qrcode.toDataURL(url);
    res.send(`<img src="${qrCode}">`);
  } catch (err) {
    res.status(500).json({ message: "Error generating QR code" });
  }
});

module.exports = router;
