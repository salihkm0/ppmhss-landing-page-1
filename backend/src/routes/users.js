const express = require("express");
const bcrypt = require("bcryptjs");
const { AdminUser, Role } = require("../models");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// All user management routes require Super Admin
router.use(requireAuth, requireRole("Super Admin"));

router.get("/", async (req, res) => {
  try {
    const users = await AdminUser.find()
      .select("-passwordHash")
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, email, password, role, isActive } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: "Name, email, and password are required." });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters." });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await AdminUser.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: "Email is already registered." });
    }

    const roleDoc = await Role.findOne({ name: role });
    if (!roleDoc) {
      return res.status(400).json({ error: `Role "${role}" does not exist.` });
    }
    const chosenRole = roleDoc.name;
    const passwordHash = await bcrypt.hash(password, 10);

    const created = await AdminUser.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: chosenRole,
      isActive: isActive !== false,
    });

    res.status(201).json({
      _id: created._id,
      name: created.name,
      email: created.email,
      role: created.role,
      isActive: created.isActive,
      createdAt: created.createdAt,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { name, email, password, role, isActive } = req.body;
    const target = await AdminUser.findById(req.params.id);
    if (!target) {
      return res.status(404).json({ error: "User not found." });
    }

    const isSelf = String(target._id) === String(req.admin.id);
    if (isSelf && role && role !== "Super Admin") {
      return res
        .status(400)
        .json({ error: "You cannot demote your own Super Admin account." });
    }
    if (isSelf && isActive === false) {
      return res
        .status(400)
        .json({ error: "You cannot deactivate your own account." });
    }

    if (name) target.name = name.trim();
    if (email) target.email = email.toLowerCase().trim();
    if (role) {
      const roleDoc = await Role.findOne({ name: role });
      if (!roleDoc) {
        return res.status(400).json({ error: `Role "${role}" does not exist.` });
      }
      target.role = roleDoc.name;
    }
    if (typeof isActive === "boolean") target.isActive = isActive;
    if (password && password.trim().length > 0) {
      if (password.trim().length < 6) {
        return res
          .status(400)
          .json({ error: "Password must be at least 6 characters." });
      }
      target.passwordHash = await bcrypt.hash(password.trim(), 10);
    }

    await target.save();
    res.json({
      _id: target._id,
      name: target.name,
      email: target.email,
      role: target.role,
      isActive: target.isActive,
      createdAt: target.createdAt,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    if (String(req.params.id) === String(req.admin.id)) {
      return res
        .status(400)
        .json({ error: "You cannot delete your own active account." });
    }
    const deleted = await AdminUser.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "User not found." });
    }
    res.json({ ok: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

