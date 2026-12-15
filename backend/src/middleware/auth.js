const jwt = require("jsonwebtoken");
const { AdminUser, Role } = require("../models");

const ALL_SECTIONS = [
  "news",
  "awards",
  "gallery",
  "streams",
  "faculty",
  "calendar",
  "syllabus",
  "scholarships",
  "resources",
  "facilities",
  "clubs",
  "toppers",
  "leadership",
  "pta",
  "milestones",
  "alumni",
  "faqs",
  "inquiries",
  "governance",
  "pages",
  "notices",
];

function buildRules(sectionKeys, actions = { view: true, add: true, edit: true, delete: true }) {
  const rules = {};
  for (const key of sectionKeys) {
    rules[key] = {
      view: Boolean(actions.view || actions.add || actions.edit || actions.delete),
      add: Boolean(actions.add),
      edit: Boolean(actions.edit),
      delete: Boolean(actions.delete),
    };
  }
  return rules;
}

const DEFAULT_ROLES = [
  {
    name: "Super Admin",
    description: "Full CMS, Site Settings & User/Role Management",
    permissions: ["*"],
    rules: buildRules(ALL_SECTIONS),
    canManageUsers: true,
    canManageSettings: true,
    isSystem: true,
  },
  {
    name: "Content Editor",
    description: "Manage News, Awards, Gallery & Campus/Heritage",
    permissions: [
      "news",
      "awards",
      "gallery",
      "facilities",
      "clubs",
      "toppers",
      "leadership",
      "pta",
      "milestones",
      "alumni",
      "faqs",
    ],
    rules: buildRules([
      "news",
      "awards",
      "gallery",
      "facilities",
      "clubs",
      "toppers",
      "leadership",
      "pta",
      "milestones",
      "alumni",
      "faqs",
    ]),
    canManageUsers: false,
    canManageSettings: false,
    isSystem: false,
  },
  {
    name: "Academic Coordinator",
    description: "Manage Streams, Faculty, Calendar, Syllabus & Resources",
    permissions: [
      "streams",
      "faculty",
      "calendar",
      "syllabus",
      "scholarships",
      "resources",
    ],
    rules: buildRules([
      "streams",
      "faculty",
      "calendar",
      "syllabus",
      "scholarships",
      "resources",
    ]),
    canManageUsers: false,
    canManageSettings: false,
    isSystem: false,
  },
  {
    name: "Media Manager",
    description: "Manage Gallery & News/Events media uploads",
    permissions: ["gallery", "news"],
    rules: buildRules(["gallery", "news"]),
    canManageUsers: false,
    canManageSettings: false,
    isSystem: false,
  },
  {
    name: "Viewer",
    description: "Read-only access to view all CMS sections",
    permissions: ALL_SECTIONS,
    rules: buildRules(ALL_SECTIONS, { view: true, add: false, edit: false, delete: false }),
    canManageUsers: false,
    canManageSettings: false,
    isSystem: false,
  },
];

async function ensureDefaultRoles() {
  for (const r of DEFAULT_ROLES) {
    const exists = await Role.findOne({ name: r.name });
    if (!exists) {
      await Role.create(r);
    } else if (!exists.rules || Object.keys(exists.rules).length === 0) {
      exists.rules = r.rules;
      exists.permissions = r.permissions;
      await exists.save();
    }
  }
}

function normalizeRules(roleDoc) {
  if (!roleDoc) return {};
  if (roleDoc.name === "Super Admin" || (roleDoc.permissions || []).includes("*")) {
    return buildRules(ALL_SECTIONS);
  }
  if (roleDoc.rules && typeof roleDoc.rules === "object" && Object.keys(roleDoc.rules).length > 0) {
    const out = {};
    for (const [k, v] of Object.entries(roleDoc.rules)) {
      if (v && (v.view || v.add || v.edit || v.delete)) {
        out[k] = {
          view: Boolean(v.view || v.add || v.edit || v.delete),
          add: Boolean(v.add),
          edit: Boolean(v.edit),
          delete: Boolean(v.delete),
        };
      }
    }
    return out;
  }
  return buildRules(roleDoc.permissions || []);
}

async function resolveRolePermissions(roleName) {
  const roleDoc = await Role.findOne({ name: roleName });
  if (roleDoc) {
    const rules = normalizeRules(roleDoc);
    return {
      permissions: roleDoc.name === "Super Admin" ? ["*"] : Object.keys(rules),
      rules,
      canManageUsers: Boolean(roleDoc.canManageUsers || roleName === "Super Admin"),
      canManageSettings: Boolean(
        roleDoc.canManageSettings || roleName === "Super Admin"
      ),
    };
  }
  const fallback = DEFAULT_ROLES.find((r) => r.name === roleName);
  return {
    permissions: fallback ? fallback.permissions : [],
    rules: fallback ? fallback.rules : {},
    canManageUsers: fallback ? fallback.canManageUsers : false,
    canManageSettings: fallback ? fallback.canManageSettings : false,
  };
}

async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized: Missing token" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "ppmhss-golden-jubilee-secret-2026"
    );
    const user = await AdminUser.findById(decoded.id).select("-passwordHash");
    if (!user) {
      return res.status(401).json({ error: "Unauthorized: User no longer exists" });
    }
    if (user.isActive === false) {
      return res
        .status(403)
        .json({ error: "Account is deactivated. Contact Super Admin." });
    }

    const perms = await resolveRolePermissions(user.role);
    req.admin = {
      id: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
      permissions: perms.permissions,
      rules: perms.rules,
      canManageUsers: perms.canManageUsers,
      canManageSettings: perms.canManageSettings,
    };
    next();
  } catch {
    return res.status(401).json({ error: "Unauthorized: Invalid or expired token" });
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.admin || !allowedRoles.includes(req.admin.role)) {
      return res.status(403).json({
        error: `Forbidden: Requires ${allowedRoles.join(" or ")} role.`,
      });
    }
    next();
  };
}

function requireSectionAction(sectionKey, action = "edit") {
  return (req, res, next) => {
    if (req.admin?.role === "Super Admin" || (req.admin?.permissions || []).includes("*")) {
      return next();
    }
    const sectionRule = req.admin?.rules?.[sectionKey];
    if (sectionRule && sectionRule[action]) {
      return next();
    }
    return res.status(403).json({
      error: `Forbidden: Role "${req.admin?.role}" cannot "${action}" in "${sectionKey}".`,
    });
  };
}

module.exports = {
  ALL_SECTIONS,
  DEFAULT_ROLES,
  ensureDefaultRoles,
  resolveRolePermissions,
  requireAuth,
  requireRole,
  requireSectionAction,
};
