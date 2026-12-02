const express = require("express");
const { Role, AdminUser } = require("../models");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Any authenticated admin can read roles
router.get("/", requireAuth, async (req, res) => {
  try {
    const roles = await Role.find().sort({ isSystem: -1, createdAt: 1 });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Only Super Admin can create, edit, or delete roles & rules
router.post("/", requireAuth, requireRole("Super Admin"), async (req, res) => {
  try {
    const { name, description, rules, permissions, canManageSettings } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: "Role name is required." });
    }
    const trimmed = name.trim();
    const existing = await Role.findOne({ name: trimmed });
    if (existing) {
      return res.status(409).json({ error: "A role with this name already exists." });
    }

    const cleanRules = {};
    if (rules && typeof rules === "object") {
      for (const [key, val] of Object.entries(rules)) {
        if (val && (val.view || val.add || val.edit || val.delete)) {
          cleanRules[key] = {
            view: Boolean(val.view || val.add || val.edit || val.delete),
            add: Boolean(val.add),
            edit: Boolean(val.edit),
            delete: Boolean(val.delete),
          };
        }
      }
    }
    const derivedPermissions =
      Object.keys(cleanRules).length > 0
        ? Object.keys(cleanRules)
        : Array.isArray(permissions)
          ? permissions
          : [];

    const created = await Role.create({
      name: trimmed,
      description: (description || "").trim(),
      permissions: derivedPermissions,
      rules: cleanRules,
      canManageUsers: false,
      canManageSettings: Boolean(canManageSettings),
      isSystem: false,
    });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", requireAuth, requireRole("Super Admin"), async (req, res) => {
  try {
    const { name, description, rules, permissions, canManageSettings } = req.body;
    const roleDoc = await Role.findById(req.params.id);
    if (!roleDoc) {
      return res.status(404).json({ error: "Role not found." });
    }
    if (roleDoc.name === "Super Admin" || roleDoc.isSystem) {
      return res
        .status(400)
        .json({ error: "System Super Admin role rules cannot be restricted." });
    }

    const oldName = roleDoc.name;
    const newName = name && name.trim() ? name.trim() : oldName;

    if (newName !== oldName) {
      const dup = await Role.findOne({ name: newName });
      if (dup) {
        return res.status(409).json({ error: "Role name already exists." });
      }
      roleDoc.name = newName;
      await AdminUser.updateMany({ role: oldName }, { role: newName });
    }

    if (typeof description === "string") roleDoc.description = description.trim();
    if (rules && typeof rules === "object") {
      const cleanRules = {};
      for (const [key, val] of Object.entries(rules)) {
        if (val && (val.view || val.add || val.edit || val.delete)) {
          cleanRules[key] = {
            view: Boolean(val.view || val.add || val.edit || val.delete),
            add: Boolean(val.add),
            edit: Boolean(val.edit),
            delete: Boolean(val.delete),
          };
        }
      }
      roleDoc.rules = cleanRules;
      roleDoc.permissions = Object.keys(cleanRules);
    } else if (Array.isArray(permissions)) {
      roleDoc.permissions = permissions;
    }
    if (typeof canManageSettings === "boolean") {
      roleDoc.canManageSettings = canManageSettings;
    }

    await roleDoc.save();
    res.json(roleDoc);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", requireAuth, requireRole("Super Admin"), async (req, res) => {
  try {
    const roleDoc = await Role.findById(req.params.id);
    if (!roleDoc) {
      return res.status(404).json({ error: "Role not found." });
    }
    if (roleDoc.name === "Super Admin" || roleDoc.isSystem) {
      return res.status(400).json({ error: "Cannot delete the Super Admin role." });
    }

    const assignedCount = await AdminUser.countDocuments({ role: roleDoc.name });
    if (assignedCount > 0) {
      return res.status(400).json({
        error: `Cannot delete "${roleDoc.name}" while ${assignedCount} user(s) are assigned to it. Reassign those users first.`,
      });
    }

    await Role.findByIdAndDelete(req.params.id);
    res.json({ ok: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

