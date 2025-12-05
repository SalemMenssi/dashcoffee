const express = require("express");
const router = express.Router();
const Server = require("../models/Server");
const jwt = require("jsonwebtoken");

// Generate Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// Login
router.post("/login", async (req, res) => {
  const { contact, password } = req.body;
  const server = await Server.findOne({ contact });

  if (server && (await server.matchPassword(password))) {
    res.json({
      _id: server._id,
      name: server.name,
      contact: server.contact,
      role: server.role,
      token: generateToken(server._id),
    });
  } else {
    res.status(401).json({ message: "Invalid contact or password" });
  }
});

// Create Server
router.post("/", async (req, res) => {
  const { name, contact, role, password } = req.body;
  const serverExists = await Server.findOne({ contact });

  if (serverExists) {
    res.status(400).json({ message: "Server already exists" });
  }

  const server = await Server.create({
    name,
    contact,
    role,
    password,
  });

  if (server) {
    res.status(201).json({
      _id: server._id,
      name: server.name,
      contact: server.contact,
      role: server.role,
      token: generateToken(server._id),
    });
  } else {
    res.status(400).json({ message: "Invalid server data" });
  }
});

// Get all servers
router.get("/", async (req, res) => {
  const servers = await Server.find({});
  res.json(servers);
});

module.exports = router;
