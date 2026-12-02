const express = require("express");
const { InquirySubmission } = require("../models");
const { requireAuth, requireSectionAction } = require("../middleware/auth");
const { logAudit } = require("./audit");

const router = express.Router();

function makeReferenceId(type) {
  const prefix = type === "Alumni" ? "ALU" : type === "Contact" ? "CON" : "ADM";
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${new Date().getFullYear()}-${rand}`;
}

// Public endpoint: submit Admission Inquiry, Alumni Registration, or Contact Inquiry
router.post("/", async (req, res) => {
  try {
    const {
      type,
      name,
      phone,
      email,
      sectionOrBatch,
      organizationOrSchool,
      location,
      message,
    } = req.body;

    const cleanName = String(name || "").trim().slice(0, 120);
    const cleanEmail = String(email || "").trim().slice(0, 160);
    const cleanPhone = String(phone || "").trim().slice(0, 30);

    if (!cleanName) {
      return res.status(400).json({ error: "Name is required." });
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }
    const validType = ["Admission", "Alumni", "Contact"].includes(type)
      ? type
      : "Contact";

    let referenceId = makeReferenceId(validType);
    // Ensure uniqueness
    while (await InquirySubmission.findOne({ referenceId })) {
      referenceId = makeReferenceId(validType);
    }

    const created = await InquirySubmission.create({
      referenceId,
      type: validType,
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      sectionOrBatch: String(sectionOrBatch || "").trim().slice(0, 120),
      organizationOrSchool: String(organizationOrSchool || "").trim().slice(0, 200),
      location: String(location || "").trim().slice(0, 160),
      message: String(message || "").trim().slice(0, 2000),
      status: "New",
    });

    res.status(201).json({
      ok: true,
      referenceId: created.referenceId,
      submission: created,
    });
  } catch (err) {
    res.status(400).json({ error: err.message || "Submission failed." });
  }
});

// Admin endpoint: list submissions
router.get(
  "/",
  requireAuth,
  requireSectionAction("inquiries", "view"),
  async (req, res) => {
    try {
      const filter = {};
      if (req.query.type && req.query.type !== "All") {
        filter.type = req.query.type;
      }
      if (req.query.status && req.query.status !== "All") {
        filter.status = req.query.status;
      }
      const items = await InquirySubmission.find(filter).sort({ createdAt: -1 });
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Admin endpoint: update status
router.put(
  "/:id",
  requireAuth,
  requireSectionAction("inquiries", "edit"),
  async (req, res) => {
    try {
      const { status } = req.body;
      const updated = await InquirySubmission.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
      );
      if (!updated) return res.status(404).json({ error: "Submission not found" });

      await logAudit(req, {
        action: "UPDATE",
        section: "inquiries",
        targetId: updated._id,
        targetLabel: `${updated.referenceId} (${updated.status})`,
      });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

// Admin endpoint: delete submission
router.delete(
  "/:id",
  requireAuth,
  requireSectionAction("inquiries", "delete"),
  async (req, res) => {
    try {
      const deleted = await InquirySubmission.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: "Submission not found" });

      await logAudit(req, {
        action: "DELETE",
        section: "inquiries",
        targetId: req.params.id,
        targetLabel: `${deleted.referenceId} (${deleted.name})`,
      });
      res.json({ ok: true, id: req.params.id });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;

