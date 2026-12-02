const express = require("express");
const { AuditLog } = require("../models");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

async function logAudit(req, { action, section, targetId = "", targetLabel = "" }) {
  try {
    if (!req.admin) return;
    await AuditLog.create({
      actorId: String(req.admin.id || ""),
      actorName: req.admin.name || "Unknown",
      actorEmail: req.admin.email || "",
      actorRole: req.admin.role || "Unknown",
      action,
      section,
      targetId: String(targetId || ""),
      targetLabel: String(targetLabel || "").slice(0, 140),
    });
  } catch (err) {
    console.error("Audit log write failed:", err.message);
  }
}

router.get("/", requireAuth, requireRole("Super Admin"), async (req, res) => {
  try {
    const filter = {};
    if (req.query.section && req.query.section !== "All") {
      filter.section = req.query.section;
    }
    if (req.query.action && req.query.action !== "All") {
      filter.action = req.query.action;
    }
    const logs = await AuditLog.find(filter).sort({ createdAt: -1 }).limit(150);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
module.exports.logAudit = logAudit;

