const express = require("express");
const router = express.Router();
const Table = require("../models/Table");
const qrcode = require("qrcode");

// Create Table
router.post("/", async (req, res) => {
  const { name, menu, server } = req.body;
  const table = await Table.create({
    name,
    menu,
    server,
  });

  if (table) {
    res.status(201).json(table);
  } else {
    res.status(400).json({ message: "Invalid table data" });
  }
});

// Get all tables
router.get("/", async (req, res) => {
  const tables = await Table.find({}).populate("menu").populate("server");
  res.json(tables);
});

// Update Table
router.put("/:id", async (req, res) => {
  const { name, status, menu, server } = req.body;
  const table = await Table.findById(req.params.id);

  if (table) {
    table.name = name;
    table.status = status;
    table.menu = menu;
    table.server = server;
    const updatedTable = await table.save();
    res.json(updatedTable);
  } else {
    res.status(404).json({ message: "Table not found" });
  }
});

// Delete Table
router.delete("/:id", async (req, res) => {
  const table = await Table.findById(req.params.id);
  if (table) {
    await table.remove();
    res.json({ message: "Table removed" });
  } else {
    res.status(404).json({ message: "Table not found" });
  }
});

// Generate QR Code
router.get("/:id/qrcode", async (req, res) => {
  const table = await Table.findById(req.params.id);
  if (table && table.menu) {
    const url = `${req.protocol}://${req.get("host")}/menu/${table.menu}`;
    try {
      const qrCode = await qrcode.toDataURL(url);
      res.send(`<img src="${qrCode}">`);
    } catch (err) {
      res.status(500).json({ message: "Error generating QR code" });
    }
  } else {
    res.status(404).json({ message: "Table or menu not found" });
  }
});

module.exports = router;
