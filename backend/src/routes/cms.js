const express = require("express");
const jwt = require("jsonwebtoken");
const {
  NewsEvent,
  Award,
  GalleryItem,
  AcademicStream,
  LeadershipMessage,
  Faculty,
  Facility,
  SiteSettings,
  TimelineMilestone,
  PTAMember,
  CalendarEvent,
  SyllabusDocument,
  Scholarship,
  ResourceItem,
  SchoolClub,
  AcademicTopper,
  AlumniProfile,
  FaqItem,
  GovernanceMember,
  PageContent,
  NoticeItem,
} = require("../models");
const {
  requireAuth,
  requireSectionAction,
} = require("../middleware/auth");
const { logAudit } = require("./audit");

const router = express.Router();

function getRecordLabel(doc) {
  if (!doc) return "";
  return doc.title || doc.name || doc.question || doc.subject || doc.year || "";
}

function pickSchemaFields(Model, body) {
  if (!body || typeof body !== "object") return {};
  const allowed = new Set(
    Object.keys(Model.schema.paths).filter(
      (p) => p !== "_id" && p !== "__v" && p !== "createdAt" && p !== "updatedAt"
    )
  );
  const clean = {};
  for (const [k, v] of Object.entries(body)) {
    const topKey = k.split(".")[0];
    if (allowed.has(k) || allowed.has(topKey)) {
      clean[k] = v;
    }
  }
  return clean;
}

function hasValidAdminToken(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  try {
    jwt.verify(
      authHeader.split(" ")[1],
      process.env.JWT_SECRET || "ppmhss-golden-jubilee-secret-2026"
    );
    return true;
  } catch {
    return false;
  }
}

function createCrudRouter(Model, sortField = { createdAt: -1 }, sectionKey = "") {
  const sub = express.Router();
  const addGuard = sectionKey
    ? [requireAuth, requireSectionAction(sectionKey, "add")]
    : [requireAuth];
  const editGuard = sectionKey
    ? [requireAuth, requireSectionAction(sectionKey, "edit")]
    : [requireAuth];
  const deleteGuard = sectionKey
    ? [requireAuth, requireSectionAction(sectionKey, "delete")]
    : [requireAuth];

  sub.get("/", async (req, res) => {
    try {
      const filter = {};
      if (req.query.wing) filter.wing = req.query.wing;
      if (req.query.category && req.query.category !== "All") {
        filter.category = req.query.category;
      }
      if (req.query.level) filter.level = req.query.level;
      if (req.query.slug) filter.slug = req.query.slug;

      const includeDrafts =
        req.query.includeDrafts === "true" && hasValidAdminToken(req);
      if (!includeDrafts) {
        filter.isPublished = { $ne: false };
      }

      const items = await Model.find(filter).sort(sortField);
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  sub.post("/", ...addGuard, async (req, res) => {
    try {
      const payload = pickSchemaFields(Model, req.body);
      const created = await Model.create(payload);
      await logAudit(req, {
        action: "CREATE",
        section: sectionKey || "cms",
        targetId: created._id,
        targetLabel: getRecordLabel(created),
      });
      res.status(201).json(created);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  sub.put("/:id", ...editGuard, async (req, res) => {
    try {
      const payload = pickSchemaFields(Model, req.body);
      const updated = await Model.findByIdAndUpdate(req.params.id, payload, {
        new: true,
        runValidators: true,
      });
      if (!updated) return res.status(404).json({ error: "Record not found" });
      await logAudit(req, {
        action: "UPDATE",
        section: sectionKey || "cms",
        targetId: updated._id,
        targetLabel: getRecordLabel(updated),
      });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  sub.delete("/:id", ...deleteGuard, async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: "Record not found" });
      await logAudit(req, {
        action: "DELETE",
        section: sectionKey || "cms",
        targetId: req.params.id,
        targetLabel: getRecordLabel(deleted),
      });
      res.json({ deleted: true, id: req.params.id });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return sub;
}

router.use("/news", createCrudRouter(NewsEvent, { createdAt: -1 }, "news"));
router.use("/awards", createCrudRouter(Award, { createdAt: -1 }, "awards"));
router.use("/gallery", createCrudRouter(GalleryItem, { createdAt: -1 }, "gallery"));
router.use("/streams", createCrudRouter(AcademicStream, { createdAt: 1 }, "streams"));
router.use("/leadership", createCrudRouter(LeadershipMessage, { createdAt: 1 }, "leadership"));
router.use("/faculty", createCrudRouter(Faculty, { createdAt: 1 }, "faculty"));
router.use("/facilities", createCrudRouter(Facility, { createdAt: 1 }, "facilities"));
router.use("/milestones", createCrudRouter(TimelineMilestone, { createdAt: 1 }, "milestones"));
router.use("/pta", createCrudRouter(PTAMember, { createdAt: 1 }, "pta"));
router.use("/calendar", createCrudRouter(CalendarEvent, { createdAt: 1 }, "calendar"));
router.use("/syllabus", createCrudRouter(SyllabusDocument, { createdAt: 1 }, "syllabus"));
router.use("/scholarships", createCrudRouter(Scholarship, { createdAt: 1 }, "scholarships"));
router.use("/resources", createCrudRouter(ResourceItem, { createdAt: 1 }, "resources"));
router.use("/clubs", createCrudRouter(SchoolClub, { createdAt: 1 }, "clubs"));
router.use("/toppers", createCrudRouter(AcademicTopper, { createdAt: 1 }, "toppers"));
router.use("/alumni", createCrudRouter(AlumniProfile, { createdAt: 1 }, "alumni"));
router.use("/faqs", createCrudRouter(FaqItem, { createdAt: 1 }, "faqs"));
router.use("/governance", createCrudRouter(GovernanceMember, { createdAt: 1 }, "governance"));
router.use("/pages", createCrudRouter(PageContent, { pageName: 1 }, "pages"));
router.use("/notices", createCrudRouter(NoticeItem, { createdAt: -1 }, "notices"));

// Site Settings (singleton document)
router.get("/settings", async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create({});
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put(
  "/settings",
  requireAuth,
  (req, res, next) => {
    if (req.admin?.role === "Super Admin" || req.admin?.canManageSettings) {
      return next();
    }
    return res
      .status(403)
      .json({ error: "Forbidden: Role does not have Site Settings permission." });
  },
  async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create(req.body);
    } else {
      Object.assign(settings, req.body);
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Aggregated public payload for fast hydration
router.get("/public/site-data", async (req, res) => {
  try {
    const includeDrafts =
      req.query.includeDrafts === "true" && hasValidAdminToken(req);
    const pub = includeDrafts ? {} : { isPublished: { $ne: false } };
    const [
      news,
      awards,
      gallery,
      streams,
      leadership,
      faculty,
      facilities,
      settings,
      milestones,
      pta,
      calendar,
      syllabus,
      scholarships,
      resources,
      clubs,
      toppers,
      alumni,
      faqs,
      pages,
      notices,
    ] = await Promise.all([
      NewsEvent.find(pub).sort({ createdAt: -1 }),
      Award.find(pub).sort({ createdAt: 1 }),
      GalleryItem.find(pub).sort({ createdAt: 1 }),
      AcademicStream.find(pub).sort({ createdAt: 1 }),
      LeadershipMessage.find(pub).sort({ createdAt: 1 }),
      Faculty.find(pub).sort({ createdAt: 1 }),
      Facility.find(pub).sort({ createdAt: 1 }),
      SiteSettings.findOne(),
      TimelineMilestone.find(pub).sort({ createdAt: 1 }),
      PTAMember.find(pub).sort({ createdAt: 1 }),
      CalendarEvent.find(pub).sort({ createdAt: 1 }),
      SyllabusDocument.find(pub).sort({ createdAt: 1 }),
      Scholarship.find(pub).sort({ createdAt: 1 }),
      ResourceItem.find(pub).sort({ createdAt: 1 }),
      SchoolClub.find(pub).sort({ createdAt: 1 }),
      AcademicTopper.find(pub).sort({ createdAt: 1 }),
      AlumniProfile.find(pub).sort({ createdAt: 1 }),
      FaqItem.find(pub).sort({ createdAt: 1 }),
      PageContent.find(pub).sort({ pageName: 1 }),
      NoticeItem.find(pub).sort({ createdAt: -1 }),
    ]);

    res.json({
      news,
      awards,
      gallery,
      streams,
      leadership,
      faculty,
      facilities,
      settings,
      milestones,
      pta,
      calendar,
      syllabus,
      scholarships,
      resources,
      clubs,
      toppers,
      alumni,
      faqs,
      pages,
      notices,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

