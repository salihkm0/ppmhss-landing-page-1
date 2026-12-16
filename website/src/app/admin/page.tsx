"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Newspaper,
  Trophy,
  Image as ImageIcon,
  GraduationCap,
  Users,
  Building,
  Settings,
  Plus,
  Bell,
  Pencil,
  Trash2,
  Eye,
  LogOut,
  ExternalLink,
  X,
  CheckCircle2,
  RefreshCw,
  Calendar,
  BookOpen,
  Award,
  FileText,
  Sparkles,
  History,
  HelpCircle,
  UserCheck,
  HeartHandshake,
  Search,
  Database,
  Menu,
  ChevronRight,
  Upload,
  Loader2,
  Shield,
  UserPlus,
  Activity,
  KeyRound,
  FolderOpen,
  Copy,
  Film,
  Inbox,
} from "lucide-react";
import { adminRequest, uploadMediaFile, TOKEN_KEY, USER_KEY } from "@/lib/api";

type TabKey =
  | "overview"
  | "news"
  | "awards"
  | "gallery"
  | "streams"
  | "faculty"
  | "facilities"
  | "leadership"
  | "pta"
  | "milestones"
  | "calendar"
  | "syllabus"
  | "scholarships"
  | "resources"
  | "clubs"
  | "toppers"
  | "alumni"
  | "faqs"
  | "sections"
  | "settings"
  | "users"
  | "audit"
  | "media"
  | "inquiries"
  | "governance"
  | "pages"
  | "notices";

interface SectionRule {
  view: boolean;
  add: boolean;
  edit: boolean;
  delete: boolean;
}

interface AdminUser {
  id?: string;
  name: string;
  email: string;
  role: string;
  permissions?: string[];
  rules?: Record<string, SectionRule>;
  canManageUsers?: boolean;
  canManageSettings?: boolean;
}

interface RoleRecord {
  _id: string;
  name: string;
  description: string;
  permissions: string[];
  rules?: Record<string, SectionRule>;
  canManageUsers?: boolean;
  canManageSettings?: boolean;
  isSystem?: boolean;
}

interface AdminUserRecord {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive?: boolean;
  createdAt?: string;
}

interface AuditLogRecord {
  _id: string;
  actorName: string;
  actorEmail: string;
  actorRole: string;
  action: "CREATE" | "UPDATE" | "DELETE" | "UPLOAD";
  section: string;
  targetLabel?: string;
  createdAt: string;
}

interface MediaLibraryItem {
  key: string;
  url: string;
  fileName: string;
  folder: string;
  type: "image" | "video" | "pdf";
  size: number;
  lastModified: string;
}

interface InquiryRecord {
  _id: string;
  referenceId: string;
  type: "Admission" | "Alumni" | "Contact";
  name: string;
  phone?: string;
  email?: string;
  sectionOrBatch?: string;
  organizationOrSchool?: string;
  location?: string;
  message?: string;
  status: "New" | "Reviewed" | "Contacted" | "Archived";
  createdAt: string;
}

interface CmsRecord {
  _id: string;
  updatedAt?: string;
  [key: string]: unknown;
}

interface FieldDef {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "number" | "checkbox" | "array";
  options?: string[];
  required?: boolean;
}

type CollectionTabKey = Exclude<
  TabKey,
  "overview" | "sections" | "settings" | "users" | "audit" | "media" | "inquiries"
>;

const TAB_CONFIG: Record<
  CollectionTabKey,
  {
    label: string;
    endpoint: string;
    titleField: string;
    subtitleField: string;
    badgeField?: string;
    imageField?: string;
    fields: FieldDef[];
  }
> = {
  pages: {
    label: "Page Heroes & Content",
    endpoint: "/pages",
    titleField: "pageName",
    subtitleField: "slug",
    badgeField: "badge",
    fields: [
      { name: "pageName", label: "Page Name", type: "text", required: true },
      { name: "slug", label: "Page Route (e.g. /about)", type: "text", required: true },
      { name: "badge", label: "Eyebrow Badge", type: "text" },
      { name: "title", label: "Hero Title", type: "text", required: true },
      { name: "highlightedText", label: "Highlighted Title Part", type: "text" },
      { name: "subtitle", label: "Hero Subtitle", type: "textarea", required: true },
      { name: "heroImages", label: "Hero Slider Image URLs (comma-separated)", type: "array" },
      { name: "metaTitle", label: "SEO Meta Title (optional)", type: "text" },
      { name: "metaDescription", label: "SEO Meta Description (optional)", type: "textarea" },
      { name: "metaKeywords", label: "SEO Keywords (comma-separated, optional)", type: "text" },
    ],
  },
  notices: {
    label: "Official Noticeboard",
    endpoint: "/notices",
    titleField: "title",
    subtitleField: "date",
    badgeField: "isUrgent",
    fields: [
      { name: "title", label: "Notice Title", type: "text", required: true },
      { name: "date", label: "Display Date (e.g. November 2026)", type: "text", required: true },
      { name: "body", label: "Notice Description / Body", type: "textarea", required: true },
      { name: "isUrgent", label: "Mark as Urgent / Priority", type: "checkbox" },
      { name: "expiresAt", label: "Auto-Archive Expiry Date (YYYY-MM-DD, optional)", type: "text" },
      { name: "isArchived", label: "Archive Notice (Move to Archived Tab)", type: "checkbox" },
      { name: "attachmentUrl", label: "Optional PDF Circular URL", type: "text" },
    ],
  },
  news: {
    label: "News & Events",
    endpoint: "/news",
    titleField: "title",
    subtitleField: "date",
    badgeField: "category",
    imageField: "image",
    fields: [
      { name: "title", label: "Headline", type: "text", required: true },
      { name: "date", label: "Date", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["Academics", "Sports", "Arts", "Notice", "Golden Jubilee"],
      },
      { name: "image", label: "Image URL", type: "text", required: true },
      { name: "summary", label: "Short Summary", type: "textarea", required: true },
      { name: "content", label: "Full Article Content", type: "textarea", required: true },
      { name: "isUrgent", label: "Mark as Urgent / Priority", type: "checkbox" },
      { name: "expiresAt", label: "Expiry Date (YYYY-MM-DD, optional)", type: "text" },
      { name: "isArchived", label: "Archive Notice (Move to Expired Archive)", type: "checkbox" },
    ],
  },
  awards: {
    label: "Institutional Awards",
    endpoint: "/awards",
    titleField: "title",
    subtitleField: "awardedBy",
    badgeField: "year",
    imageField: "image",
    fields: [
      { name: "title", label: "Award Title", type: "text", required: true },
      { name: "year", label: "Year", type: "text", required: true },
      { name: "awardedBy", label: "Awarded By", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["Academic", "Environment", "Civic & Youth", "Arts & Sports"],
      },
      { name: "image", label: "Image URL", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
  },
  gallery: {
    label: "Campus Gallery",
    endpoint: "/gallery",
    titleField: "title",
    subtitleField: "date",
    badgeField: "category",
    imageField: "image",
    fields: [
      { name: "title", label: "Photo Title", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: [
          "Campus",
          "Academics",
          "Sports",
          "Arts & Culture",
          "Events & Celebrations",
        ],
      },
      { name: "date", label: "Year / Date", type: "text", required: true },
      {
        name: "aspectRatio",
        label: "Aspect Ratio",
        type: "select",
        options: ["landscape", "portrait", "square"],
      },
      { name: "image", label: "Image URL", type: "text", required: true },
      { name: "description", label: "Caption Description", type: "textarea" },
    ],
  },
  streams: {
    label: "Academic Streams",
    endpoint: "/streams",
    titleField: "name",
    subtitleField: "intakeCapacity",
    badgeField: "code",
    imageField: "image",
    fields: [
      { name: "slug", label: "Slug ID", type: "text", required: true },
      { name: "name", label: "Stream Name", type: "text", required: true },
      { name: "code", label: "Stream Code", type: "text", required: true },
      {
        name: "level",
        label: "Level",
        type: "select",
        options: ["Higher Secondary", "High School"],
      },
      { name: "intakeCapacity", label: "Intake Capacity", type: "text", required: true },
      { name: "image", label: "Image URL", type: "text", required: true },
      { name: "subjects", label: "Subjects (comma-separated)", type: "array" },
      { name: "careerProspects", label: "Career Prospects (comma-separated)", type: "array" },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
  },
  faculty: {
    label: "Faculty Roster",
    endpoint: "/faculty",
    titleField: "name",
    subtitleField: "designation",
    badgeField: "wing",
    imageField: "image",
    fields: [
      {
        name: "wing",
        label: "Academic Wing",
        type: "select",
        options: ["High School", "Higher Secondary"],
      },
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "designation", label: "Designation", type: "text", required: true },
      { name: "department", label: "Department", type: "text", required: true },
      { name: "qualification", label: "Qualification", type: "text", required: true },
      { name: "experienceYears", label: "Years of Experience", type: "number" },
      { name: "email", label: "Email Address", type: "text" },
      { name: "phone", label: "Phone Number", type: "text" },
      { name: "isFormer", label: "Former / Retired Faculty", type: "checkbox" },
      { name: "tenure", label: "Tenure / Service Years (e.g., 1995–2022)", type: "text" },
      { name: "image", label: "Photo URL", type: "text", required: true },
    ],
  },
  facilities: {
    label: "Campus Facilities",
    endpoint: "/facilities",
    titleField: "title",
    subtitleField: "description",
    badgeField: "category",
    imageField: "image",
    fields: [
      { name: "title", label: "Facility Title", type: "text", required: true },
      { name: "category", label: "Category", type: "text", required: true },
      { name: "image", label: "Image URL", type: "text", required: true },
      { name: "features", label: "Features (comma-separated)", type: "array" },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
  },
  leadership: {
    label: "Leadership Messages",
    endpoint: "/leadership",
    titleField: "name",
    subtitleField: "designationNote",
    badgeField: "role",
    imageField: "image",
    fields: [
      { name: "slug", label: "Slug ID", type: "text", required: true },
      { name: "role", label: "Role", type: "text", required: true },
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "title", label: "Message Title", type: "text", required: true },
      { name: "designationNote", label: "Designation Note", type: "text", required: true },
      { name: "image", label: "Portrait URL", type: "text", required: true },
      { name: "shortQuote", label: "Short Quote", type: "textarea", required: true },
      { name: "fullMessage", label: "Full Message Paragraphs (comma-separated)", type: "array" },
    ],
  },
  pta: {
    label: "PTA Committee",
    endpoint: "/pta",
    titleField: "name",
    subtitleField: "designation",
    badgeField: "role",
    imageField: "image",
    fields: [
      { name: "role", label: "PTA Role", type: "text", required: true },
      { name: "name", label: "Member Name", type: "text", required: true },
      { name: "designation", label: "Designation", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["Executive", "Parent Representative", "Teacher Representative"],
      },
      { name: "image", label: "Member Photo (Upload or URL)", type: "text" },
      { name: "contact", label: "Contact (optional)", type: "text" },
    ],
  },
  governance: {
    label: "Management & Former Heads",
    endpoint: "/governance",
    titleField: "name",
    subtitleField: "role",
    badgeField: "category",
    imageField: "image",
    fields: [
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["Management Committee", "Former Principal", "Former Headmaster"],
      },
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "role", label: "Role / Title", type: "text", required: true },
      { name: "tenure", label: "Tenure / Service Years (e.g., 2012–2020)", type: "text" },
      { name: "qualificationOrNote", label: "Qualification / Note", type: "text" },
      { name: "image", label: "Photo (Upload or URL)", type: "text" },
    ],
  },
  milestones: {
    label: "Heritage Timeline",
    endpoint: "/milestones",
    titleField: "title",
    subtitleField: "description",
    badgeField: "year",
    fields: [
      { name: "year", label: "Year", type: "text", required: true },
      { name: "tag", label: "Tag (e.g. FOUNDATION)", type: "text", required: true },
      { name: "title", label: "Milestone Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
  },
  calendar: {
    label: "Academic Calendar",
    endpoint: "/calendar",
    titleField: "title",
    subtitleField: "date",
    badgeField: "category",
    fields: [
      { name: "date", label: "Date / Range", type: "text", required: true },
      { name: "month", label: "Month Label", type: "text", required: true },
      { name: "title", label: "Event Title", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["Academic", "Exam", "Event", "Holiday", "Meeting"],
      },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "isImportant", label: "Highlight as Important", type: "checkbox" },
    ],
  },
  syllabus: {
    label: "Syllabus Documents",
    endpoint: "/syllabus",
    titleField: "subject",
    subtitleField: "className",
    badgeField: "academicYear",
    fields: [
      { name: "className", label: "Class / Wing", type: "text", required: true },
      { name: "subject", label: "Subject(s)", type: "text", required: true },
      { name: "academicYear", label: "Academic Year", type: "text", required: true },
      { name: "fileSize", label: "File Size", type: "text" },
      { name: "downloadUrl", label: "PDF URL", type: "text" },
    ],
  },
  scholarships: {
    label: "Scholarships",
    endpoint: "/scholarships",
    titleField: "title",
    subtitleField: "benefitAmount",
    badgeField: "provider",
    fields: [
      { name: "title", label: "Scholarship Title", type: "text", required: true },
      { name: "provider", label: "Provider", type: "text", required: true },
      { name: "targetGroup", label: "Target Group", type: "text", required: true },
      { name: "benefitAmount", label: "Benefit Amount", type: "text", required: true },
      { name: "deadline", label: "Deadline", type: "text", required: true },
      { name: "applicationMode", label: "Application Mode", type: "text", required: true },
      { name: "fileUrl", label: "Application Form PDF (Upload or URL)", type: "text" },
      { name: "eligibility", label: "Eligibility Criteria (comma-separated)", type: "array" },
    ],
  },
  resources: {
    label: "Downloads & Papers",
    endpoint: "/resources",
    titleField: "title",
    subtitleField: "classLevel",
    badgeField: "category",
    fields: [
      { name: "title", label: "Resource Title", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["Question Paper", "Worksheet", "Form", "Exam Time Table", "Circular"],
      },
      { name: "classLevel", label: "Class Level", type: "text", required: true },
      { name: "year", label: "Year", type: "text", required: true },
      { name: "fileSize", label: "File Size", type: "text" },
      { name: "fileUrl", label: "PDF Document (Upload or URL)", type: "text" },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
  },
  clubs: {
    label: "Student Clubs",
    endpoint: "/clubs",
    titleField: "name",
    subtitleField: "coordinator",
    badgeField: "membersCount",
    imageField: "image",
    fields: [
      { name: "name", label: "Club Name", type: "text", required: true },
      { name: "coordinator", label: "Coordinator", type: "text", required: true },
      { name: "membersCount", label: "Members Count", type: "text", required: true },
      { name: "activities", label: "Activities (comma-separated)", type: "array" },
      { name: "image", label: "Club Photo (Upload or URL)", type: "text" },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
  },
  toppers: {
    label: "Board Toppers",
    endpoint: "/toppers",
    titleField: "name",
    subtitleField: "stream",
    badgeField: "score",
    imageField: "photo",
    fields: [
      { name: "name", label: "Student Name", type: "text", required: true },
      { name: "year", label: "Batch Year", type: "text", required: true },
      { name: "stream", label: "Stream / Exam", type: "text", required: true },
      { name: "achievement", label: "Achievement", type: "text", required: true },
      { name: "score", label: "Score Badge", type: "text", required: true },
      { name: "photo", label: "Photo URL", type: "text", required: true },
      { name: "aspiration", label: "Current Status / Aspiration", type: "text" },
    ],
  },
  alumni: {
    label: "Notable Alumni",
    endpoint: "/alumni",
    titleField: "name",
    subtitleField: "currentRole",
    badgeField: "batch",
    imageField: "image",
    fields: [
      { name: "name", label: "Alumni Name", type: "text", required: true },
      { name: "batch", label: "Batch", type: "text", required: true },
      { name: "stream", label: "Stream", type: "text", required: true },
      { name: "currentRole", label: "Current Role", type: "text", required: true },
      { name: "organization", label: "Organization", type: "text", required: true },
      { name: "location", label: "Location", type: "text", required: true },
      { name: "image", label: "Photo URL", type: "text", required: true },
      { name: "testimonial", label: "Testimonial", type: "textarea", required: true },
    ],
  },
  faqs: {
    label: "FAQs",
    endpoint: "/faqs",
    titleField: "question",
    subtitleField: "answer",
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", required: true },
    ],
  },
};

const NAV_GROUPS: {
  group: string;
  items: {
    key: TabKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}[] = [
  {
    group: "Dashboard",
    items: [{ key: "overview", label: "Overview", icon: LayoutDashboard }],
  },
  {
    group: "Core Content",
    items: [
      { key: "pages", label: "Page Heroes", icon: FileText },
      { key: "sections", label: "Home & Page Content", icon: FileText },
      { key: "notices", label: "Official Noticeboard", icon: Bell },
      { key: "news", label: "News & Events", icon: Newspaper },
      { key: "awards", label: "Awards", icon: Trophy },
      { key: "gallery", label: "Gallery", icon: ImageIcon },
      { key: "media", label: "Media Library", icon: FolderOpen },
      { key: "inquiries", label: "Inquiries Inbox", icon: Inbox },
    ],
  },
  {
    group: "Academics",
    items: [
      { key: "streams", label: "Streams", icon: GraduationCap },
      { key: "faculty", label: "Faculty", icon: Users },
      { key: "calendar", label: "Calendar", icon: Calendar },
      { key: "syllabus", label: "Syllabus", icon: BookOpen },
      { key: "scholarships", label: "Scholarships", icon: Award },
      { key: "resources", label: "Resources", icon: FileText },
    ],
  },
  {
    group: "Campus & Heritage",
    items: [
      { key: "facilities", label: "Facilities", icon: Building },
      { key: "clubs", label: "Student Clubs", icon: Sparkles },
      { key: "toppers", label: "Board Toppers", icon: Trophy },
      { key: "leadership", label: "Leadership", icon: UserCheck },
      { key: "governance", label: "Management & Former Heads", icon: Building },
      { key: "pta", label: "PTA Committee", icon: Users },
      { key: "milestones", label: "Timeline", icon: History },
      { key: "alumni", label: "Alumni", icon: HeartHandshake },
      { key: "faqs", label: "FAQs", icon: HelpCircle },
    ],
  },
  {
    group: "System",
    items: [
      { key: "users", label: "Users & Roles", icon: Shield },
      { key: "audit", label: "Audit Logs", icon: Activity },
      { key: "settings", label: "Site Settings", icon: Settings },
    ],
  },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  const [dataMap, setDataMap] = useState<Record<string, CmsRecord[]>>({});
  const [settings, setSettings] = useState<Record<string, unknown>>({
    urgentBannerActive: true,
    urgentBannerTitle: "Urgent Announcement",
    urgentBannerText: "",
    urgentBannerLink: "/alumni",
    urgentBannerLinkLabel: "Alumni Registration →",
    schoolCode: "18083",
    contactPhoneHS: "",
    contactPhoneHSE: "",
    whatsappNumber: "",
    contactEmail: "",
    address: "",
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CmsRecord | null>(null);
  const [formValues, setFormValues] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [uploadInfo, setUploadInfo] = useState<string>("");

  const [usersList, setUsersList] = useState<AdminUserRecord[]>([]);
  const [rolesList, setRolesList] = useState<RoleRecord[]>([]);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUserRecord | null>(null);
  const [userForm, setUserForm] = useState<{
    name: string;
    email: string;
    password: string;
    role: string;
    isActive: boolean;
  }>({
    name: "",
    email: "",
    password: "",
    role: "Content Editor",
    isActive: true,
  });
  const [savingUser, setSavingUser] = useState(false);

  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleRecord | null>(null);
  const [roleForm, setRoleForm] = useState<{
    name: string;
    description: string;
    rules: Record<string, SectionRule>;
    canManageSettings: boolean;
  }>({
    name: "",
    description: "",
    rules: {},
    canManageSettings: false,
  });
  const [savingRole, setSavingRole] = useState(false);

  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [auditFilterSection, setAuditFilterSection] = useState("All");
  const [pwdModalOpen, setPwdModalOpen] = useState(false);
  const [pwdForm, setPwdForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingPwd, setSavingPwd] = useState(false);

  const [mediaLibrary, setMediaLibrary] = useState<MediaLibraryItem[]>([]);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [mediaFilterType, setMediaFilterType] = useState<"all" | "image" | "video" | "pdf">("all");
  const [mediaSearch, setMediaSearch] = useState("");
  const [pickerTargetField, setPickerTargetField] = useState<string | null>(null);
  const [pickerFilterType, setPickerFilterType] = useState<"all" | "image" | "video" | "pdf">("all");
  const [inquiriesList, setInquiriesList] = useState<InquiryRecord[]>([]);
  const [inquiryFilterType, setInquiryFilterType] = useState<"All" | "Admission" | "Alumni" | "Contact">("All");
  const [settingsSubTab, setSettingsSubTab] = useState<"general" | "hero" | "heritage" | "about">("general");
  const [usersSubTab, setUsersSubTab] = useState<"users" | "roles">("users");
  const [previewRecord, setPreviewRecord] = useState<CmsRecord | null>(null);

  const isSuperAdmin = user?.role === "Super Admin" || Boolean(user?.canManageUsers);
  const canAccessMedia = useMemo(() => {
    if (!user) return false;
    if (isSuperAdmin || user.permissions?.includes("*")) return true;
    return Object.values(user.rules || {}).some((r) => r && (r.add || r.edit));
  }, [user, isSuperAdmin]);
  const hasAction = useCallback(
    (tabKey: TabKey, action: keyof SectionRule) => {
      if (!user) return false;
      if (user.role === "Super Admin" || user.permissions?.includes("*")) {
        return true;
      }
      if (tabKey === "overview") return action === "view";
      if (tabKey === "users" || tabKey === "audit") return Boolean(user.canManageUsers);
      if (tabKey === "settings") return Boolean(user.canManageSettings);
      if (tabKey === "media") return canAccessMedia;

      const rule = user.rules?.[tabKey];
      if (rule) return Boolean(rule[action]);
      if (user.permissions?.includes(tabKey)) return true;
      return false;
    },
    [user, canAccessMedia]
  );
  const canViewTab = useCallback(
    (tabKey: TabKey) => {
      if (tabKey === "overview") return true;
      if (tabKey === "users" || tabKey === "audit") return isSuperAdmin;
      if (tabKey === "settings" || tabKey === "sections") return isSuperAdmin || Boolean(user?.canManageSettings);
      if (tabKey === "media") return canAccessMedia;
      return (
        hasAction(tabKey, "view") ||
        hasAction(tabKey, "add") ||
        hasAction(tabKey, "edit") ||
        hasAction(tabKey, "delete")
      );
    },
    [hasAction, isSuperAdmin, user, canAccessMedia]
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      const siteData = await adminRequest<
        Record<string, CmsRecord[]> & { settings?: Record<string, unknown> }
      >("/public/site-data?includeDrafts=true");

      const nextMap: Record<string, CmsRecord[]> = {};
      (Object.keys(TAB_CONFIG) as CollectionTabKey[]).forEach((key) => {
        nextMap[key] = Array.isArray(siteData[key]) ? siteData[key] : [];
      });
      setDataMap(nextMap);

      if (siteData.settings) {
        setSettings(siteData.settings);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const savedUser = localStorage.getItem(USER_KEY);
    if (!token) {
      router.push("/admin/login");
      return;
    }
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser) as AdminUser;
        setUser(parsed);
      } catch {
        // ignore
      }
    }
    adminRequest<{ user: AdminUser }>("/auth/me")
      .then((res) => {
        if (res?.user) {
          setUser(res.user);
          localStorage.setItem(USER_KEY, JSON.stringify(res.user));
          if (res.user.role === "Super Admin" || res.user.canManageUsers) {
            adminRequest<AdminUserRecord[]>("/users")
              .then((u) => setUsersList(u))
              .catch(() => {});
            adminRequest<RoleRecord[]>("/roles")
              .then((r) => setRolesList(r))
              .catch(() => {});
            adminRequest<AuditLogRecord[]>("/audit")
              .then((a) => setAuditLogs(a))
              .catch(() => {});
          }
        }
      })
      .catch(() => {});
    loadAllData();
  }, [router, loadAllData]);

  const loadUsers = useCallback(async () => {
    try {
      const list = await adminRequest<AdminUserRecord[]>("/users");
      setUsersList(list);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const loadAuditLogs = useCallback(async () => {
    try {
      const list = await adminRequest<AuditLogRecord[]>("/audit");
      setAuditLogs(list);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const loadInquiries = useCallback(async () => {
    try {
      const list = await adminRequest<InquiryRecord[]>("/inquiries");
      setInquiriesList(list);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const handleUpdateInquiryStatus = async (
    id: string,
    status: InquiryRecord["status"]
  ) => {
    try {
      await adminRequest(`/inquiries/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      showToast(`Status updated to ${status}`);
      await loadInquiries();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to update status");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("Delete this inquiry permanently?")) return;
    try {
      await adminRequest(`/inquiries/${id}`, { method: "DELETE" });
      showToast("Inquiry deleted!");
      await loadInquiries();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  const loadMediaLibrary = useCallback(async () => {
    setMediaLoading(true);
    try {
      const res = await adminRequest<{ items: MediaLibraryItem[] }>("/upload/library");
      setMediaLibrary(res.items || []);
    } catch (err) {
      console.error(err);
    } finally {
      setMediaLoading(false);
    }
  }, []);

  const handleDeleteMediaItem = async (key: string) => {
    if (!confirm("Delete this file permanently from AWS S3? Any pages using this URL will lose the file.")) {
      return;
    }
    try {
      await adminRequest(`/upload/library?key=${encodeURIComponent(key)}`, {
        method: "DELETE",
      });
      showToast("Deleted from AWS S3!");
      await loadMediaLibrary();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to delete file");
    }
  };

  const handleMediaLibraryUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingField("mediaLibrary");
    let uploadedCount = 0;
    try {
      for (const file of Array.from(files)) {
        await uploadMediaFile(file, "media");
        uploadedCount += 1;
      }
      showToast(
        uploadedCount === 1
          ? "Uploaded to AWS S3!"
          : `Uploaded ${uploadedCount} files to AWS S3!`
      );
      await loadMediaLibrary();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Upload to AWS S3 failed");
      if (uploadedCount > 0) {
        await loadMediaLibrary();
      }
    } finally {
      setUploadingField(null);
    }
  };

  const openMediaPicker = (fieldName: string) => {
    setPickerTargetField(fieldName);
    setPickerFilterType(fieldName === "fileUrl" ? "pdf" : "all");
    setMediaSearch("");
    loadMediaLibrary();
  };

  const handlePickMediaItem = (item: MediaLibraryItem) => {
    if (!pickerTargetField) return;
    const sizeLabel =
      item.size >= 1024 * 1024
        ? `${(item.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.max(1, Math.round(item.size / 1024))} KB`;

    setFormValues((prev) => ({
      ...prev,
      [pickerTargetField]: item.url,
      ...(pickerTargetField === "fileUrl" ? { fileSize: sizeLabel } : {}),
    }));
    setUploadInfo(`Selected from S3 Library: ${item.fileName} (${sizeLabel})`);
    setPickerTargetField(null);
    showToast("Selected from Media Library!");
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      alert("New passwords do not match.");
      return;
    }
    setSavingPwd(true);
    try {
      await adminRequest("/auth/change-password", {
        method: "PUT",
        body: JSON.stringify({
          currentPassword: pwdForm.currentPassword,
          newPassword: pwdForm.newPassword,
        }),
      });
      setPwdModalOpen(false);
      setPwdForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      showToast("Password changed successfully!");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to change password");
    } finally {
      setSavingPwd(false);
    }
  };

  const loadRoles = useCallback(async () => {
    try {
      const list = await adminRequest<RoleRecord[]>("/roles");
      setRolesList(list);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const openCreateRoleModal = () => {
    setEditingRole(null);
    setRoleForm({
      name: "",
      description: "",
      rules: {},
      canManageSettings: false,
    });
    setRoleModalOpen(true);
  };

  const openEditRoleModal = (r: RoleRecord) => {
    setEditingRole(r);
    const initialRules: Record<string, SectionRule> = {};
    if (r.rules && Object.keys(r.rules).length > 0) {
      for (const [k, v] of Object.entries(r.rules)) {
        initialRules[k] = {
          view: Boolean(v.view || v.add || v.edit || v.delete),
          add: Boolean(v.add),
          edit: Boolean(v.edit),
          delete: Boolean(v.delete),
        };
      }
    } else {
      for (const k of r.permissions || []) {
        initialRules[k] = { view: true, add: true, edit: true, delete: true };
      }
    }
    setRoleForm({
      name: r.name,
      description: r.description || "",
      rules: initialRules,
      canManageSettings: Boolean(r.canManageSettings),
    });
    setRoleModalOpen(true);
  };

  const toggleRuleAction = (sectionKey: string, action: keyof SectionRule) => {
    setRoleForm((prev) => {
      const curr = prev.rules[sectionKey] || {
        view: false,
        add: false,
        edit: false,
        delete: false,
      };
      let next: SectionRule;
      if (action === "view") {
        const nextView = !curr.view;
        next = nextView
          ? { ...curr, view: true }
          : { view: false, add: false, edit: false, delete: false };
      } else {
        const nextVal = !curr[action];
        next = {
          ...curr,
          [action]: nextVal,
          view: nextVal ? true : curr.view,
        };
      }
      const nextRules = { ...prev.rules };
      if (!next.view && !next.add && !next.edit && !next.delete) {
        delete nextRules[sectionKey];
      } else {
        nextRules[sectionKey] = next;
      }
      return { ...prev, rules: nextRules };
    });
  };

  const toggleAllRowActions = (sectionKey: string) => {
    setRoleForm((prev) => {
      const curr = prev.rules[sectionKey];
      const allOn = Boolean(curr?.view && curr?.add && curr?.edit && curr?.delete);
      const nextRules = { ...prev.rules };
      if (allOn) {
        delete nextRules[sectionKey];
      } else {
        nextRules[sectionKey] = { view: true, add: true, edit: true, delete: true };
      }
      return { ...prev, rules: nextRules };
    });
  };

  const handleSaveRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingRole(true);
    try {
      if (editingRole) {
        await adminRequest(`/roles/${editingRole._id}`, {
          method: "PUT",
          body: JSON.stringify(roleForm),
        });
        showToast("Role & rules updated!");
      } else {
        await adminRequest("/roles", {
          method: "POST",
          body: JSON.stringify(roleForm),
        });
        showToast("New role created!");
      }
      setRoleModalOpen(false);
      await Promise.all([loadRoles(), loadUsers()]);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to save role");
    } finally {
      setSavingRole(false);
    }
  };

  const handleDeleteRole = async (id: string) => {
    if (!confirm("Delete this custom role?")) return;
    try {
      await adminRequest(`/roles/${id}`, { method: "DELETE" });
      showToast("Role deleted!");
      await loadRoles();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to delete role");
    }
  };

  const openCreateUserModal = () => {
    setEditingUser(null);
    const defaultRole =
      rolesList.find((r) => r.name !== "Super Admin")?.name || "Viewer";
    setUserForm({
      name: "",
      email: "",
      password: "",
      role: defaultRole,
      isActive: true,
    });
    setUserModalOpen(true);
  };

  const openEditUserModal = (u: AdminUserRecord) => {
    setEditingUser(u);
    setUserForm({
      name: u.name,
      email: u.email,
      password: "",
      role: u.role,
      isActive: u.isActive !== false,
    });
    setUserModalOpen(true);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingUser(true);
    try {
      if (editingUser) {
        const payload: Record<string, unknown> = {
          name: userForm.name,
          email: userForm.email,
          role: userForm.role,
          isActive: userForm.isActive,
        };
        if (userForm.password.trim()) {
          payload.password = userForm.password.trim();
        }
        await adminRequest(`/users/${editingUser._id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        showToast("User updated in MongoDB!");
      } else {
        await adminRequest("/users", {
          method: "POST",
          body: JSON.stringify(userForm),
        });
        showToast("New user created!");
      }
      setUserModalOpen(false);
      await loadUsers();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to save user");
    } finally {
      setSavingUser(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Delete this admin user permanently?")) return;
    try {
      await adminRequest(`/users/${id}`, { method: "DELETE" });
      showToast("User deleted!");
      await loadUsers();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to delete user");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    router.push("/admin/login");
  };

  const openCreateModal = () => {
    if (activeTab === "overview" || activeTab === "settings" || activeTab === "sections" || activeTab === "users" || activeTab === "audit" || activeTab === "media" || activeTab === "inquiries") return;
    const cfg = TAB_CONFIG[activeTab];
    const defaults: Record<string, unknown> = {};
    cfg.fields.forEach((f) => {
      if (f.type === "select" && f.options?.length) defaults[f.name] = f.options[0];
      else if (f.type === "checkbox") defaults[f.name] = false;
      else if (f.type === "number") defaults[f.name] = 5;
      else defaults[f.name] = "";
    });
    setEditingRecord(null);
    setFormValues(defaults);
    setUploadInfo("");
    setModalOpen(true);
  };

  const openEditModal = (record: CmsRecord) => {
    if (activeTab === "overview" || activeTab === "settings" || activeTab === "sections" || activeTab === "users" || activeTab === "audit" || activeTab === "media" || activeTab === "inquiries") return;
    const cfg = TAB_CONFIG[activeTab];
    const initial: Record<string, unknown> = {};
    cfg.fields.forEach((f) => {
      const val = record[f.name];
      if (f.type === "array" && Array.isArray(val)) {
        initial[f.name] = val.join(", ");
      } else {
        initial[f.name] = val ?? "";
      }
    });
    setEditingRecord(record);
    setFormValues(initial);
    setUploadInfo("");
    setModalOpen(true);
  };

  const handleFileUpload = async (
    fieldName: string,
    file: File | undefined
  ) => {
    if (!file) return;
    setUploadingField(fieldName);
    setUploadInfo("");
    try {
      const res = await uploadMediaFile(file, activeTab);
      const isPdf = file.type === "application/pdf";
      const origKb = Math.round(res.originalSize / 1024);
      const compKb = Math.round(res.compressedSize / 1024);
      const sizeLabel =
        res.originalSize >= 1024 * 1024
          ? `${(res.originalSize / (1024 * 1024)).toFixed(1)} MB`
          : `${origKb} KB`;

      setFormValues((prev) => {
        if (fieldName === "heroImages") {
          const existing = String(prev.heroImages || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          return {
            ...prev,
            heroImages: [...existing, res.url].join(", "),
          };
        }
        return {
          ...prev,
          [fieldName]: res.url,
          ...(isPdf ? { fileSize: sizeLabel } : {}),
        };
      });

      setUploadInfo(
        isPdf
          ? `Uploaded PDF (${sizeLabel}) • Stored on AWS S3 / CloudFront`
          : `Compressed ${origKb} KB → ${compKb} KB (${res.compressionRatio} smaller) • Uploaded to S3/CloudFront`
      );
      showToast(isPdf ? "PDF uploaded to AWS S3!" : "Compressed & uploaded to AWS S3!");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingField(null);
    }
  };

  const handleSaveRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "overview" || activeTab === "settings" || activeTab === "sections" || activeTab === "users" || activeTab === "audit" || activeTab === "media" || activeTab === "inquiries") return;
    const cfg = TAB_CONFIG[activeTab];
    setSaving(true);

    try {
      const payload: Record<string, unknown> = {};
      cfg.fields.forEach((f) => {
        const raw = formValues[f.name];
        if (f.type === "array") {
          payload[f.name] = String(raw || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        } else if (f.type === "number") {
          payload[f.name] = Number(raw) || 0;
        } else {
          payload[f.name] = raw;
        }
      });
      payload.isPublished = formValues.isPublished !== false;

      if (editingRecord) {
        await adminRequest(`${cfg.endpoint}/${editingRecord._id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        showToast(`${cfg.label} updated in MongoDB!`);
      } else {
        await adminRequest(cfg.endpoint, {
          method: "POST",
          body: JSON.stringify(payload),
        });
        showToast(`New item added to ${cfg.label}!`);
      }

      setModalOpen(false);
      await loadAllData();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to save record");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (rec: CmsRecord) => {
    if (
      activeTab === "overview" ||
      activeTab === "settings" ||
      activeTab === "sections" ||
      activeTab === "users" ||
      activeTab === "audit" ||
      activeTab === "media" ||
      activeTab === "inquiries"
    )
      return;
    const cfg = TAB_CONFIG[activeTab];
    const nextState = rec.isPublished === false;
    try {
      await adminRequest(`${cfg.endpoint}/${rec._id}`, {
        method: "PUT",
        body: JSON.stringify({ isPublished: nextState }),
      });
      showToast(nextState ? "Published to live website!" : "Moved to Drafts (hidden from public site).");
      await loadAllData();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to update publish status");
    }
  };

  const handleDeleteRecord = async (id: string) => {
    if (activeTab === "overview" || activeTab === "settings" || activeTab === "sections" || activeTab === "users" || activeTab === "audit" || activeTab === "media" || activeTab === "inquiries") return;
    if (!confirm("Delete this record from MongoDB?")) return;
    const cfg = TAB_CONFIG[activeTab];

    try {
      await adminRequest(`${cfg.endpoint}/${id}`, { method: "DELETE" });
      showToast("Record deleted.");
      await loadAllData();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminRequest("/settings", {
        method: "PUT",
        body: JSON.stringify(settings),
      });
      showToast("Site settings saved to MongoDB!");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const currentConfig =
    activeTab !== "overview" && activeTab !== "settings" && activeTab !== "sections" && activeTab !== "users" && activeTab !== "audit" && activeTab !== "media" && activeTab !== "inquiries"
      ? TAB_CONFIG[activeTab]
      : null;

  const filteredRecords = useMemo(() => {
    if (!currentConfig) return [];
    const list = dataMap[activeTab] || [];
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      (rec) =>
        String(rec[currentConfig.titleField] || "")
          .toLowerCase()
          .includes(q) ||
        String(rec[currentConfig.subtitleField] || "")
          .toLowerCase()
          .includes(q)
    );
  }, [currentConfig, dataMap, activeTab, searchQuery]);

  const totalRecords = useMemo(() => {
    return Object.values(dataMap).reduce((sum, arr) => sum + (arr?.length || 0), 0);
  }, [dataMap]);

  const currentPageLabel =
    activeTab === "overview"
      ? "Dashboard Overview"
      : activeTab === "sections"
      ? "Home & Page Content"
      : activeTab === "settings"
      ? "Site Settings (SEO & Meta)"
      : activeTab === "users"
      ? "Users & Roles"
      : activeTab === "audit"
      ? "Activity Audit Logs"
      : activeTab === "media"
      ? "S3 / CloudFront Media Library"
      : activeTab === "inquiries"
      ? "Inquiries & Alumni Inbox"
      : TAB_CONFIG[activeTab].label;

  const sidebarMarkup = (
    <div className="flex flex-col h-full bg-[#021812] text-slate-300">
      {/* Sidebar Brand Header */}
      <div className="h-16 px-5 border-b border-white/10 flex items-center gap-3 flex-shrink-0">
        <div className="w-9 h-9 rounded-full overflow-hidden bg-white p-0.5 flex-shrink-0">
          <Image
            src="https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797238051080-2caba5199312.webp"
            alt="P.P.M.H.S.S."
            width={36}
            height={36}
            className="object-contain rounded-full"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-black text-white tracking-tight truncate">
            P.P.M.H.S.S. CMS
          </p>
          <p className="text-[10px] font-medium text-emerald-400">
            MERN Admin Console
          </p>
        </div>
      </div>

      {/* Grouped Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) => canViewTab(item.key));
          if (visibleItems.length === 0) return null;
          return (
          <div key={group.group}>
            <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {group.group}
            </p>
            <div className="space-y-0.5">
              {visibleItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.key;
                const count =
                  item.key === "users"
                    ? usersList.length
                    : item.key === "media"
                    ? mediaLibrary.length || null
                    : item.key === "inquiries"
                    ? inquiriesList.length || null
                    : item.key !== "overview" && item.key !== "settings" && item.key !== "sections" && item.key !== "audit"
                    ? dataMap[item.key]?.length ?? 0
                    : null;

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.key);
                      setSearchQuery("");
                      setMobileNavOpen(false);
                      if (item.key === "media" && mediaLibrary.length === 0) {
                        loadMediaLibrary();
                      }
                      if (item.key === "inquiries") {
                        loadInquiries();
                      }
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {count !== null && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-white/5 text-slate-400"
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          );
        })}
      </div>

      {/* Sidebar User Footer */}
      <div className="p-3 border-t border-white/10 flex-shrink-0">
        <div className="p-2.5 rounded-xl bg-white/5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-bold text-white truncate">
                {user?.name || "CMS Admin"}
              </p>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold whitespace-nowrap">
                {user?.role || "Viewer"}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 truncate mt-0.5">
              {user?.email || "admin@ppmhss.edu"}
            </p>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              type="button"
              onClick={() => setPwdModalOpen(true)}
              title="Change My Password"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-300 transition-colors cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex bg-[#F1F5F9] overflow-hidden">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-[#064E3B] text-white text-xs font-bold shadow-2xl flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0 border-r border-slate-200">
        {sidebarMarkup}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="w-64 h-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarMarkup}
          </div>
        </div>
      )}

      {/* Right Main Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Admin App Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-slate-100 text-slate-700"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="hidden sm:inline font-semibold">Admin</span>
              <ChevronRight className="hidden sm:inline w-3.5 h-3.5" />
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                {currentPageLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {currentConfig && (
              <div className="relative hidden md:block w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${currentConfig.label}...`}
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-emerald-500"
                />
              </div>
            )}

            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              MongoDB Live
            </span>

            <button
              type="button"
              onClick={loadAllData}
              title="Refresh Data"
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#064E3B] hover:bg-emerald-700 text-white transition-colors"
            >
              <span className="hidden sm:inline">Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Scrollable Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {loading && totalRecords === 0 ? (
            <div className="space-y-6 max-w-6xl">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-28 rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
                  >
                    <div className="h-3 w-24 rounded bg-slate-200 animate-pulse" />
                    <div className="h-7 w-16 rounded bg-slate-200 animate-pulse" />
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    className="h-12 rounded-xl bg-slate-100 animate-pulse"
                  />
                ))}
              </div>
            </div>
          ) : (
          <>
          {activeTab === "overview" && (
            <div className="space-y-6 max-w-6xl">
              {/* Top KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-bold uppercase">Total Records</span>
                    <Database className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-3xl font-black text-slate-900">{totalRecords}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-1">
                    Across 17 MongoDB collections
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-bold uppercase">News &amp; Events</span>
                    <Newspaper className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-3xl font-black text-slate-900">
                    {dataMap.news?.length || 0}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">Active announcements</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-bold uppercase">Faculty &amp; Staff</span>
                    <Users className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-3xl font-black text-slate-900">
                    {dataMap.faculty?.length || 0}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">High School &amp; HSE</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-bold uppercase">Gallery &amp; Awards</span>
                    <Trophy className="w-4 h-4 text-amber-500" />
                  </div>
                  <p className="text-3xl font-black text-slate-900">
                    {(dataMap.gallery?.length || 0) + (dataMap.awards?.length || 0)}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">Media &amp; honors</p>
                </div>
              </div>

              {/* Collections Directory Grid */}
              <div>
                <h2 className="text-sm font-extrabold text-slate-700 uppercase tracking-wider mb-3">
                  Manage Website Collections
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {(Object.keys(TAB_CONFIG) as CollectionTabKey[])
                    .filter((key) => canViewTab(key))
                    .map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTab(key)}
                      className="text-left p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-md transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-[#064E3B]">
                          {TAB_CONFIG[key].label}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {dataMap[key]?.length || 0} records
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-emerald-50 text-slate-500 group-hover:text-[#064E3B] flex items-center justify-center transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "users" && isSuperAdmin && (
            <div className="space-y-5 max-w-6xl">
              {/* Sub-Tab Bar: First Users, then Roles */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start">
                  <button
                    type="button"
                    onClick={() => setUsersSubTab("users")}
                    className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                      usersSubTab === "users"
                        ? "bg-[#064E3B] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Users ({usersList.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setUsersSubTab("roles")}
                    className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                      usersSubTab === "roles"
                        ? "bg-[#064E3B] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Roles &amp; Rules ({rolesList.length})
                  </button>
                </div>

                {usersSubTab === "users" ? (
                  <button
                    type="button"
                    onClick={openCreateUserModal}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Add New User</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={openCreateRoleModal}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Role</span>
                  </button>
                )}
              </div>

              {/* Tab 1: Users Directory */}
              {usersSubTab === "users" && (
                <div className="rounded-2xl bg-white border border-slate-200 shadow-2xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          <th className="py-3 px-4">User</th>
                          <th className="py-3 px-4">Role</th>
                          <th className="py-3 px-4 hidden sm:table-cell">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {usersList.map((u) => (
                          <tr key={u._id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3 px-4">
                              <p className="text-xs sm:text-sm font-bold text-slate-900">
                                {u.name}
                              </p>
                              <p className="text-[11px] text-slate-500">{u.email}</p>
                            </td>
                            <td className="py-3 px-4">
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#064E3B] border border-emerald-200/70">
                                {u.role}
                              </span>
                            </td>
                            <td className="py-3 px-4 hidden sm:table-cell">
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                                  u.isActive !== false
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                    : "bg-rose-50 text-rose-700 border-rose-200"
                                }`}
                              >
                                {u.isActive !== false ? "Active" : "Disabled"}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openEditUserModal(u)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-[#064E3B] text-xs font-bold transition-colors cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  <span className="hidden sm:inline">Edit</span>
                                </button>
                                {u.email !== user?.email && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteUser(u._id)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span className="hidden sm:inline">Delete</span>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 2: Roles & Permission Rules */}
              {usersSubTab === "roles" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {rolesList.map((r) => (
                    <div
                      key={r._id}
                      className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-[#064E3B] border border-emerald-200">
                            {r.name}
                          </span>
                          {!r.isSystem && (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEditRoleModal(r)}
                                className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-[#064E3B] text-[11px] font-bold cursor-pointer"
                              >
                                Edit Rules
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteRole(r._id)}
                                className="p-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                                title="Delete Role"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                          {r.description || "Custom CMS role"}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100">
                        {r.permissions.includes("*") ? (
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] font-bold">
                            All Sections + Users + Settings
                          </span>
                        ) : r.permissions.length === 0 ? (
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-semibold">
                            No Section Access
                          </span>
                        ) : (
                          r.permissions.map((perm) => {
                            const rule = r.rules?.[perm];
                            const flags = rule
                              ? [
                                  rule.view ? "V" : "",
                                  rule.add ? "A" : "",
                                  rule.edit ? "E" : "",
                                  rule.delete ? "D" : "",
                                ]
                                  .filter(Boolean)
                                  .join("")
                              : "VAED";
                            return (
                              <span
                                key={perm}
                                className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold"
                              >
                                {TAB_CONFIG[perm as CollectionTabKey]?.label || perm}{" "}
                                <span className="text-emerald-700 font-bold">({flags})</span>
                              </span>
                            );
                          })
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "inquiries" && canViewTab("inquiries") && (
            <div className="space-y-5 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-slate-900">
                    Admission Inquiries, Alumni &amp; Contact Inbox ({inquiriesList.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Live form submissions from /admissions, /alumni, and /contact saved to MongoDB.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {(["All", "Admission", "Alumni", "Contact"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setInquiryFilterType(t)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                        inquiryFilterType === t
                          ? "bg-[#064E3B] text-white"
                          : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={loadInquiries}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-3 px-4">Ref / Type</th>
                        <th className="py-3 px-4">Applicant / Sender</th>
                        <th className="py-3 px-4 hidden md:table-cell">Details</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {inquiriesList
                        .filter(
                          (item) =>
                            inquiryFilterType === "All" ||
                            item.type === inquiryFilterType
                        )
                        .map((item) => (
                          <tr key={item._id} className="hover:bg-slate-50/80">
                            <td className="py-3 px-4 whitespace-nowrap">
                              <p className="font-mono font-bold text-[#064E3B]">
                                {item.referenceId}
                              </p>
                              <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                                {item.type}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-bold text-slate-900">{item.name}</p>
                              <p className="text-[11px] text-slate-500">
                                {[item.phone, item.email].filter(Boolean).join(" • ")}
                              </p>
                              {item.location && (
                                <p className="text-[11px] text-slate-500">{item.location}</p>
                              )}
                            </td>
                            <td className="py-3 px-4 hidden md:table-cell max-w-xs">
                              {item.sectionOrBatch && (
                                <p className="font-semibold text-slate-800">
                                  {item.sectionOrBatch}
                                </p>
                              )}
                              {item.organizationOrSchool && (
                                <p className="text-[11px] text-slate-500">
                                  {item.organizationOrSchool}
                                </p>
                              )}
                              {item.message && (
                                <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5">
                                  {item.message}
                                </p>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              {hasAction("inquiries", "edit") ? (
                                <select
                                  value={item.status}
                                  onChange={(e) =>
                                    handleUpdateInquiryStatus(
                                      item._id,
                                      e.target.value as InquiryRecord["status"]
                                    )
                                  }
                                  className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-[11px] font-bold text-slate-800"
                                >
                                  <option value="New">New</option>
                                  <option value="Reviewed">Reviewed</option>
                                  <option value="Contacted">Contacted</option>
                                  <option value="Archived">Archived</option>
                                </select>
                              ) : (
                                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                                  {item.status}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-right">
                              {hasAction("inquiries", "delete") && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteInquiry(item._id)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span className="hidden sm:inline">Delete</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      {inquiriesList.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-slate-400">
                            No inquiries or alumni registrations submitted yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "media" && canAccessMedia && (
            <div className="space-y-5 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-slate-900">
                    S3 &amp; CloudFront Media Library ({mediaLibrary.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Browse, reuse, copy CloudFront URLs, or delete uploaded images, videos, and PDFs.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={mediaSearch}
                      onChange={(e) => setMediaSearch(e.target.value)}
                      placeholder="Search filename or folder..."
                      className="pl-8 pr-3 py-2 rounded-xl border border-slate-300 bg-white text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  {(["all", "image", "video", "pdf"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setMediaFilterType(t)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold capitalize cursor-pointer transition-colors ${
                        mediaFilterType === t
                          ? "bg-[#064E3B] text-white"
                          : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {t === "pdf" ? "PDFs" : t === "all" ? "All" : `${t}s`}
                    </button>
                  ))}
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer transition-colors">
                    {uploadingField === "mediaLibrary" ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {uploadingField === "mediaLibrary"
                        ? "Uploading..."
                        : "Upload to AWS S3"}
                    </span>
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*,application/pdf,.pdf"
                      disabled={uploadingField !== null}
                      onChange={(e) => {
                        handleMediaLibraryUpload(e.target.files);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={loadMediaLibrary}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${mediaLoading ? "animate-spin" : ""}`} />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              {mediaLoading && mediaLibrary.length === 0 ? (
                <div className="py-16 text-center text-xs text-slate-500">
                  Loading AWS S3 media library...
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {mediaLibrary
                    .filter((item) => {
                      if (mediaFilterType !== "all" && item.type !== mediaFilterType) return false;
                      if (
                        mediaSearch.trim() &&
                        !item.fileName.toLowerCase().includes(mediaSearch.toLowerCase()) &&
                        !item.folder.toLowerCase().includes(mediaSearch.toLowerCase())
                      ) {
                        return false;
                      }
                      return true;
                    })
                    .map((item) => {
                      const sizeLabel =
                        item.size >= 1024 * 1024
                          ? `${(item.size / (1024 * 1024)).toFixed(1)} MB`
                          : `${Math.max(1, Math.round(item.size / 1024))} KB`;
                      return (
                        <div
                          key={item.key}
                          className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs flex flex-col justify-between"
                        >
                          <div className="relative h-40 bg-slate-100 flex items-center justify-center overflow-hidden">
                            {item.type === "image" ? (
                              <Image
                                src={item.url}
                                alt={item.fileName}
                                fill
                                sizes="300px"
                                className="object-cover"
                              />
                            ) : item.type === "pdf" ? (
                              <div className="flex flex-col items-center gap-2 text-[#064E3B]">
                                <FileText className="w-10 h-10" />
                                <span className="text-[11px] font-bold uppercase">PDF Document</span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-2 text-slate-700">
                                <Film className="w-10 h-10" />
                                <span className="text-[11px] font-bold uppercase">MP4 Video</span>
                              </div>
                            )}
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-900/75 text-white text-[10px] font-bold">
                              {item.folder}
                            </span>
                            <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/90 text-slate-800 text-[10px] font-mono font-bold">
                              {sizeLabel}
                            </span>
                          </div>

                          <div className="p-3 space-y-2.5">
                            <p className="text-xs font-bold text-slate-800 truncate" title={item.fileName}>
                              {item.fileName}
                            </p>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(item.url);
                                  showToast("CloudFront URL copied!");
                                }}
                                className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#064E3B] text-[11px] font-bold cursor-pointer"
                              >
                                <Copy className="w-3 h-3" />
                                <span>Copy URL</span>
                              </button>
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                                title="Open in new tab"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                              <button
                                type="button"
                                onClick={() => handleDeleteMediaItem(item.key)}
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                                title="Delete from S3"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}

          {activeTab === "audit" && isSuperAdmin && (
            <div className="space-y-4 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-slate-900">
                    Activity Audit Logs ({auditLogs.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tracks all CMS creates, edits, deletes, and media uploads by user &amp; role.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={auditFilterSection}
                    onChange={(e) => setAuditFilterSection(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-600"
                  >
                    <option value="All">All Sections</option>
                    {(Object.keys(TAB_CONFIG) as CollectionTabKey[]).map((k) => (
                      <option key={k} value={k}>
                        {TAB_CONFIG[k].label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={loadAuditLogs}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-3 px-4">Time</th>
                        <th className="py-3 px-4">User &amp; Role</th>
                        <th className="py-3 px-4">Action</th>
                        <th className="py-3 px-4">Section</th>
                        <th className="py-3 px-4">Item</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {auditLogs
                        .filter(
                          (log) =>
                            auditFilterSection === "All" ||
                            log.section === auditFilterSection
                        )
                        .map((log) => (
                          <tr key={log._id} className="hover:bg-slate-50/80">
                            <td className="py-3 px-4 text-slate-500 whitespace-nowrap font-mono text-[11px]">
                              {new Date(log.createdAt).toLocaleString()}
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-bold text-slate-900">{log.actorName}</p>
                              <p className="text-[10px] text-emerald-700 font-semibold">
                                {log.actorRole}
                              </p>
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                  log.action === "DELETE"
                                    ? "bg-rose-50 text-rose-700 border-rose-200"
                                    : log.action === "CREATE"
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                    : log.action === "UPLOAD"
                                    ? "bg-amber-50 text-amber-800 border-amber-200"
                                    : "bg-sky-50 text-sky-700 border-sky-200"
                                }`}
                              >
                                {log.action}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-700">
                              {TAB_CONFIG[log.section as CollectionTabKey]?.label ||
                                log.section}
                            </td>
                            <td className="py-3 px-4 text-slate-600 max-w-xs truncate">
                              {log.targetLabel || "—"}
                            </td>
                          </tr>
                        ))}
                      {auditLogs.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-10 text-center text-slate-400">
                            No audit activity recorded yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "sections" && (isSuperAdmin || Boolean(user?.canManageSettings)) && (
            <div className="max-w-5xl space-y-5">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-2xs">
                <div className="mb-6 space-y-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Home &amp; Page Sections
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Edit each section in its own tab with live preview before saving to MongoDB.
                    </p>
                  </div>

                  {/* Clean Full-Width Underline Tabs */}
                  <div className="border-b border-slate-200 flex items-center gap-1 sm:gap-2 overflow-x-auto -mx-1 px-1">
                    {[
                      { key: "general", label: "Banner & Contact", icon: Bell },
                      { key: "hero", label: "Home Hero & Stats", icon: Sparkles },
                      { key: "heritage", label: "50-Year Heritage", icon: History },
                      { key: "about", label: "About & Association", icon: Building },
                    ].map((t) => {
                      const Icon = t.icon;
                      const active = settingsSubTab === t.key;
                      return (
                        <button
                          key={t.key}
                          type="button"
                          onClick={() =>
                            setSettingsSubTab(t.key as "general" | "hero" | "heritage" | "about")
                          }
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                            active
                              ? "border-[#064E3B] text-[#064E3B]"
                              : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
                          }`}
                        >
                          <Icon className={`w-3.5 h-3.5 ${active ? "text-[#064E3B]" : "text-slate-400"}`} />
                          <span>{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <form onSubmit={handleSaveSettings} className="space-y-5">
                  {settingsSubTab === "general" && (
                    <div className="space-y-4">
                      {/* Live Urgent Banner Preview */}
                      <div className="p-4 rounded-2xl bg-amber-500 text-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="inline-block px-2 py-0.5 rounded bg-slate-950 text-white text-[10px] font-bold uppercase mb-1">
                            {String(settings.urgentBannerTitle || "Urgent Announcement")}
                          </span>
                          <p className="text-xs font-bold truncate">
                            {String(settings.urgentBannerText || "Banner preview text...")}
                          </p>
                        </div>
                        <span className="px-3 py-1.5 rounded-full bg-slate-950 text-white text-[11px] font-bold whitespace-nowrap self-start sm:self-auto">
                          {String(settings.urgentBannerLinkLabel || "View →")}
                        </span>
                      </div>

                      <label className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-xs font-bold text-emerald-950 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(settings.urgentBannerActive)}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        urgentBannerActive: e.target.checked,
                      })
                    }
                    className="w-4 h-4 accent-[#064E3B]"
                  />
                  <span>Display Urgent Announcement Banner on Public Site</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Banner Badge Title
                    </label>
                    <input
                      type="text"
                      value={String(settings.urgentBannerTitle || "")}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          urgentBannerTitle: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Action Button Text
                    </label>
                    <input
                      type="text"
                      value={String(settings.urgentBannerLinkLabel || "")}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          urgentBannerLinkLabel: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Announcement Message
                  </label>
                  <textarea
                    rows={2}
                    value={String(settings.urgentBannerText || "")}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        urgentBannerText: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Contact Email
                    </label>
                    <input
                      type="text"
                      value={String(settings.contactEmail || "")}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          contactEmail: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      School Code
                    </label>
                    <input
                      type="text"
                      value={String(settings.schoolCode || "")}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          schoolCode: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      High School Phone
                    </label>
                    <input
                      type="text"
                      value={String(settings.contactPhoneHS || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, contactPhoneHS: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Higher Secondary Phone
                    </label>
                    <input
                      type="text"
                      value={String(settings.contactPhoneHSE || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, contactPhoneHSE: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp Number (Floating Chat Button)
                  </label>
                  <input
                    type="text"
                    placeholder="+91 98765 43210"
                    value={String(settings.whatsappNumber || "")}
                    onChange={(e) =>
                      setSettings({ ...settings, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Include country code (e.g., +91). Used by the bottom-right WhatsApp chat icon across the site.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    School Address
                  </label>
                  <input
                    type="text"
                    value={String(settings.address || "")}
                    onChange={(e) =>
                      setSettings({ ...settings, address: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Footer Tagline
                  </label>
                  <input
                    type="text"
                    value={String(settings.footerTagline || "")}
                    onChange={(e) =>
                      setSettings({ ...settings, footerTagline: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Footer About Description
                  </label>
                  <textarea
                    rows={2}
                    value={String(settings.footerAbout || "")}
                    onChange={(e) =>
                      setSettings({ ...settings, footerAbout: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                    </div>
                  )}

                {/* Home Hero & Stats */}
                {settingsSubTab === "hero" && (
                <div className="space-y-4">
                  {/* Live Hero & Stats Preview */}
                  <div className="p-5 rounded-2xl bg-[#021812] text-white space-y-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      Live Hero Preview
                    </p>
                    <div>
                      <h3 className="text-xl font-black leading-tight">
                        {String(settings.heroTitleLine1 || "Inspiring Minds.")}{" "}
                        <span className="text-emerald-400">
                          {String(settings.heroTitleLine2 || "Shaping Tomorrow’s Leaders.")}
                        </span>
                      </h3>
                      <p className="text-xs text-slate-300 mt-1">
                        {String(settings.heroSubtitle || "")}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10">
                      {[
                        { v: settings.statYearsValue || "50+", l: settings.statYearsLabel || "Years" },
                        { v: settings.statStudentsValue || "4,500+", l: settings.statStudentsLabel || "Scholars" },
                        { v: settings.statFacultyValue || "160+", l: settings.statFacultyLabel || "Faculty" },
                        { v: settings.statDivisionsValue || "71+", l: settings.statDivisionsLabel || "Divisions" },
                      ].map((s, i) => (
                        <div key={i} className="p-2 rounded-xl bg-white/10">
                          <p className="text-sm font-black text-white">{String(s.v)}</p>
                          <p className="text-[10px] text-emerald-300 truncate">{String(s.l)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Home Hero &amp; Key Stats
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Hero Title Line 1
                      </label>
                      <input
                        type="text"
                        value={String(settings.heroTitleLine1 || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, heroTitleLine1: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Hero Title Line 2 (Highlighted)
                      </label>
                      <input
                        type="text"
                        value={String(settings.heroTitleLine2 || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, heroTitleLine2: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Hero Subtitle
                    </label>
                    <input
                      type="text"
                      value={String(settings.heroSubtitle || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, heroSubtitle: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { v: "statYearsValue", l: "statYearsLabel", title: "Stat 1 (Heritage)" },
                      { v: "statStudentsValue", l: "statStudentsLabel", title: "Stat 2 (Scholars)" },
                      { v: "statFacultyValue", l: "statFacultyLabel", title: "Stat 3 (Faculty)" },
                      { v: "statDivisionsValue", l: "statDivisionsLabel", title: "Stat 4 (Divisions)" },
                    ].map((st) => (
                      <div key={st.v} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                        <p className="text-[10px] font-bold text-slate-500 uppercase">{st.title}</p>
                        <input
                          type="text"
                          value={String(settings[st.v] || "")}
                          onChange={(e) =>
                            setSettings({ ...settings, [st.v]: e.target.value })
                          }
                          placeholder="Value"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold bg-white"
                        />
                        <input
                          type="text"
                          value={String(settings[st.l] || "")}
                          onChange={(e) =>
                            setSettings({ ...settings, [st.l]: e.target.value })
                          }
                          placeholder="Label"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Hero Story Intro &amp; Slider Images
                    </h4>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Story Intro Heading
                      </label>
                      <input
                        type="text"
                        value={String(settings.heroStoryTitle || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, heroStoryTitle: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Story Intro Description
                      </label>
                      <textarea
                        rows={2}
                        value={String(settings.heroStorySubtitle || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, heroStorySubtitle: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-700">
                          Hero Slider Image URLs (one URL per line, optional — uses Gallery if empty)
                        </label>
                        <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#064E3B] hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer">
                          <Upload className="w-3 h-3" />
                          <span>Add Slide Image</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              try {
                                const res = await uploadMediaFile(f, "settings");
                                const current = Array.isArray(settings.heroSliderImages)
                                  ? (settings.heroSliderImages as string[])
                                  : [];
                                setSettings((prev) => ({
                                  ...prev,
                                  heroSliderImages: [...current, res.url],
                                }));
                                showToast("Hero slide image uploaded!");
                              } catch (err: unknown) {
                                alert(err instanceof Error ? err.message : "Upload failed");
                              }
                              e.target.value = "";
                            }}
                          />
                        </label>
                      </div>
                      <textarea
                        rows={3}
                        value={
                          Array.isArray(settings.heroSliderImages)
                            ? (settings.heroSliderImages as string[]).join("\n")
                            : ""
                        }
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            heroSliderImages: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="https://... (one image URL per line)"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>
                )}

                {/* 50-Year Heritage (Legacy Snapshot) */}
                {settingsSubTab === "heritage" && (
                <div className="space-y-4">
                  {/* Live Heritage Preview */}
                  <div className="p-4 rounded-2xl bg-[#FAF9F5] border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-5 relative h-36 rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
                      {Boolean(settings.legacyImage) && (
                        <Image
                          src={String(settings.legacyImage)}
                          alt="Heritage Preview"
                          fill
                          sizes="300px"
                          className="object-cover"
                        />
                      )}
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-[#064E3B] text-white text-[10px] font-bold">
                        {String(settings.legacyAlumniCount || "45,000+")} Alumni
                      </span>
                    </div>
                    <div className="sm:col-span-7 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        Live Heritage Preview
                      </span>
                      <h4 className="text-base font-black text-slate-900">
                        {String(settings.legacyHeading || "Our 50-Year Heritage")}
                      </h4>
                      <p className="text-xs font-semibold text-slate-700">
                        {String(settings.legacySubheading || "")}
                      </p>
                      <p className="text-[11px] text-slate-500 line-clamp-2">
                        {String(settings.legacyParagraph1 || "")}
                      </p>
                    </div>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Home 50-Year Heritage Section
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Section Heading
                      </label>
                      <input
                        type="text"
                        value={String(settings.legacyHeading || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, legacyHeading: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Alumni Worldwide Count
                      </label>
                      <input
                        type="text"
                        value={String(settings.legacyAlumniCount || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, legacyAlumniCount: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Subheading
                    </label>
                    <input
                      type="text"
                      value={String(settings.legacySubheading || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, legacySubheading: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Heritage Paragraph 1
                    </label>
                    <textarea
                      rows={2}
                      value={String(settings.legacyParagraph1 || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, legacyParagraph1: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Heritage Paragraph 2
                    </label>
                    <textarea
                      rows={2}
                      value={String(settings.legacyParagraph2 || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, legacyParagraph2: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Heritage Campus Image URL (or Upload to S3)
                    </label>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Heritage Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            try {
                              const res = await uploadMediaFile(f, "settings");
                              setSettings((prev) => ({ ...prev, legacyImage: res.url }));
                              showToast("Heritage image uploaded!");
                            } catch (err: unknown) {
                              alert(err instanceof Error ? err.message : "Upload failed");
                            }
                            e.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                    <input
                      type="text"
                      value={String(settings.legacyImage || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, legacyImage: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-4">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      Home Vision, Mission, Core Values &amp; Campus Highlights
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Our Vision Summary
                        </label>
                        <textarea
                          rows={3}
                          value={String(settings.visionSummary || "")}
                          onChange={(e) =>
                            setSettings({ ...settings, visionSummary: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                        <div className="flex items-center gap-2 mt-1.5">
                          <input
                            type="text"
                            value={String(settings.visionImage || "")}
                            onChange={(e) =>
                              setSettings({ ...settings, visionImage: e.target.value })
                            }
                            placeholder="Vision card image URL"
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                          />
                          <label className="px-2.5 py-1.5 rounded-lg bg-[#064E3B] text-white text-[11px] font-bold cursor-pointer">
                            Upload
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                const res = await uploadMediaFile(f, "settings");
                                setSettings((prev) => ({ ...prev, visionImage: res.url }));
                                showToast("Vision image uploaded!");
                                e.target.value = "";
                              }}
                            />
                          </label>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Our Mission Summary
                        </label>
                        <textarea
                          rows={3}
                          value={String(settings.missionSummary || "")}
                          onChange={(e) =>
                            setSettings({ ...settings, missionSummary: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                        <div className="flex items-center gap-2 mt-1.5">
                          <input
                            type="text"
                            value={String(settings.missionImage || "")}
                            onChange={(e) =>
                              setSettings({ ...settings, missionImage: e.target.value })
                            }
                            placeholder="Mission card image URL"
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                          />
                          <label className="px-2.5 py-1.5 rounded-lg bg-[#064E3B] text-white text-[11px] font-bold cursor-pointer">
                            Upload
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                const res = await uploadMediaFile(f, "settings");
                                setSettings((prev) => ({ ...prev, missionImage: res.url }));
                                showToast("Mission image uploaded!");
                                e.target.value = "";
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Core Values (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={String(settings.coreValuesList || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, coreValuesList: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Beyond the Classroom Image URL
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={String(settings.campusHighlightImage || "")}
                          onChange={(e) =>
                            setSettings({ ...settings, campusHighlightImage: e.target.value })
                          }
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                        <label className="px-3 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-bold cursor-pointer">
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              const res = await uploadMediaFile(f, "settings");
                              setSettings((prev) => ({ ...prev, campusHighlightImage: res.url }));
                              showToast("Campus highlight image uploaded!");
                              e.target.value = "";
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Beyond the Classroom Subtitle
                        </label>
                        <textarea
                          rows={2}
                          value={String(settings.beyondClassroomSubtitle || "")}
                          onChange={(e) =>
                            setSettings({ ...settings, beyondClassroomSubtitle: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Our Progress Subtitle
                        </label>
                        <textarea
                          rows={2}
                          value={String(settings.progressSubtitle || "")}
                          onChange={(e) =>
                            setSettings({ ...settings, progressSubtitle: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                )}

                {/* About Us & Management Association */}
                {settingsSubTab === "about" && (
                <div className="space-y-4">
                  {/* Live About & Association Preview */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 items-center">
                    <div className="sm:col-span-5 relative h-36 rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
                      {Boolean(settings.aboutOriginImage) && (
                        <Image
                          src={String(settings.aboutOriginImage)}
                          alt="About Preview"
                          fill
                          sizes="300px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="sm:col-span-7 p-4 rounded-xl bg-[#064E3B] text-white space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        Association Preview
                      </span>
                      <h4 className="text-sm font-extrabold">
                        {String(settings.associationName || "Nediyiruppu Muslim Educational Association")}
                      </h4>
                      <p className="text-[11px] text-slate-200 line-clamp-3">
                        {String(settings.associationDescription || "")}
                      </p>
                    </div>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    About Page &amp; Management Association (/about)
                  </h3>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Origin Story Heading
                    </label>
                    <input
                      type="text"
                      value={String(settings.aboutOriginHeading || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, aboutOriginHeading: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Origin Story Narrative (separate paragraphs with a blank line)
                    </label>
                    <textarea
                      rows={4}
                      value={String(settings.aboutOriginBody || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, aboutOriginBody: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Origin Story Photo URL (or Upload to S3)
                    </label>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload About Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            try {
                              const res = await uploadMediaFile(f, "settings");
                              setSettings((prev) => ({ ...prev, aboutOriginImage: res.url }));
                              showToast("About photo uploaded!");
                            } catch (err: unknown) {
                              alert(err instanceof Error ? err.message : "Upload failed");
                            }
                            e.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                    <input
                      type="text"
                      value={String(settings.aboutOriginImage || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, aboutOriginImage: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Association Name
                    </label>
                    <input
                      type="text"
                      value={String(settings.associationName || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, associationName: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Association Description
                    </label>
                    <textarea
                      rows={2}
                      value={String(settings.associationDescription || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, associationDescription: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>
                )}

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    Saves all Home &amp; Page sections to MongoDB
                  </span>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 rounded-xl bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save Content"}
                  </button>
                </div>
              </form>
            </div>
            </div>
          )}

          {activeTab === "settings" && (isSuperAdmin || Boolean(user?.canManageSettings)) && (
            <div className="max-w-5xl space-y-5">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-2xs">
                <div className="mb-5">
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Site Settings — SEO &amp; Meta
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Manage global search engine metadata, OpenGraph social preview, canonical URL, and Google Search Console verification.
                  </p>
                </div>

                <form onSubmit={handleSaveSettings} className="space-y-5">
                <div className="space-y-4">
                  {/* Live Google Search Result Preview */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                      Google Search Preview
                    </p>
                    <p className="text-xs text-slate-600 truncate">
                      {String(settings.seoSiteUrl || "https://ppmhsskottukkara.com")}
                    </p>
                    <h3 className="text-base sm:text-lg font-semibold text-blue-700 leading-snug">
                      {String(
                        settings.seoSiteTitle ||
                          "P.P.M.H.S.S. Kottukkara | 50 Years of Educational Excellence (Estd. 1976)"
                      )}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {String(
                        settings.seoSiteDescription ||
                          "Panakkad Pookoyathangal Memorial Higher Secondary School (P.P.M.H.S.S. Kottukkara), Malappuram, Kerala."
                      )}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Default Site Meta Title
                    </label>
                    <input
                      type="text"
                      value={String(settings.seoSiteTitle || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, seoSiteTitle: e.target.value })
                      }
                      placeholder="P.P.M.H.S.S. Kottukkara | 50 Years of Educational Excellence (Estd. 1976)"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Default Meta Description
                    </label>
                    <textarea
                      rows={3}
                      value={String(settings.seoSiteDescription || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, seoSiteDescription: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      SEO Keywords (comma-separated)
                    </label>
                    <textarea
                      rows={2}
                      value={String(settings.seoKeywords || "")}
                      onChange={(e) =>
                        setSettings({ ...settings, seoKeywords: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Canonical Site URL
                      </label>
                      <input
                        type="text"
                        value={String(settings.seoSiteUrl || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, seoSiteUrl: e.target.value })
                        }
                        placeholder="https://ppmhsskottukkara.com"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Google Search Console Verification Code (optional)
                      </label>
                      <input
                        type="text"
                        value={String(settings.seoGoogleVerification || "")}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            seoGoogleVerification: e.target.value,
                          })
                        }
                        placeholder="google-site-verification token"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Social Share / OpenGraph Image URL
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={String(settings.seoOgImage || "")}
                        onChange={(e) =>
                          setSettings({ ...settings, seoOgImage: e.target.value })
                        }
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      />
                      <label className="px-3 py-2 rounded-xl bg-[#064E3B] text-white text-xs font-bold cursor-pointer">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const res = await uploadMediaFile(f, "settings");
                            setSettings((prev) => ({ ...prev, seoOgImage: res.url }));
                            showToast("OpenGraph image uploaded!");
                            e.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    Saves global SEO &amp; Meta settings to MongoDB
                  </span>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 rounded-xl bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save SEO Settings"}
                  </button>
                </div>
              </form>
            </div>
            </div>
          )}

          {currentConfig && (
            <div className="space-y-4 max-w-6xl">
              {/* Action Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="md:hidden relative w-full">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${currentConfig.label}...`}
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                  />
                </div>

                <p className="text-xs font-semibold text-slate-500">
                  Showing <strong className="text-slate-800">{filteredRecords.length}</strong>{" "}
                  of {dataMap[activeTab]?.length || 0} records
                </p>

                {hasAction(activeTab, "add") ? (
                  <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add {currentConfig.label}</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                    {user?.role}
                  </span>
                )}
              </div>

              {/* Proper Admin Data Table */}
              <div className="rounded-2xl bg-white border border-slate-200 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-3 px-4">Item</th>
                        {currentConfig.badgeField && (
                          <th className="py-3 px-4 hidden sm:table-cell">Category / Tag</th>
                        )}
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredRecords.map((rec) => {
                        const imgUrl = currentConfig.imageField
                          ? String(rec[currentConfig.imageField] || "")
                          : "";
                        const badgeVal = currentConfig.badgeField
                          ? String(rec[currentConfig.badgeField] || "")
                          : "";

                        return (
                          <tr
                            key={rec._id}
                            className="hover:bg-slate-50/80 transition-colors"
                          >
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3 min-w-0">
                                {imgUrl && (
                                  <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">
                                    <Image
                                      src={imgUrl}
                                      alt=""
                                      fill
                                      sizes="44px"
                                      className="object-cover"
                                    />
                                  </div>
                                )}
                                <div className="min-w-0 max-w-md">
                                  <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                                    {String(rec[currentConfig.titleField] || "Untitled")}
                                  </p>
                                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                                    {String(rec[currentConfig.subtitleField] || "")}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {currentConfig.badgeField && (
                              <td className="py-3 px-4 hidden sm:table-cell">
                                {badgeVal && (
                                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#064E3B] border border-emerald-200/70">
                                    {badgeVal}
                                  </span>
                                )}
                              </td>
                            )}

                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                {hasAction(activeTab, "edit") ? (
                                  <button
                                    type="button"
                                    onClick={() => handleTogglePublish(rec)}
                                    title={
                                      rec.isPublished === false
                                        ? "Click to Publish"
                                        : "Click to Unpublish (Draft)"
                                    }
                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                                      rec.isPublished === false
                                        ? "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"
                                        : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                                    }`}
                                  >
                                    {rec.isPublished === false ? "Draft" : "Published"}
                                  </button>
                                ) : (
                                  <span
                                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                                      rec.isPublished === false
                                        ? "bg-amber-50 text-amber-800 border-amber-200"
                                        : "bg-emerald-50 text-emerald-800 border-emerald-200"
                                    }`}
                                  >
                                    {rec.isPublished === false ? "Draft" : "Published"}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={() => setPreviewRecord(rec)}
                                  title="Preview Content"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span className="hidden lg:inline">Preview</span>
                                </button>
                                {hasAction(activeTab, "edit") && (
                                  <button
                                    type="button"
                                    onClick={() => openEditModal(rec)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-[#064E3B] text-xs font-bold transition-colors cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                    <span className="hidden sm:inline">Edit</span>
                                  </button>
                                )}
                                {hasAction(activeTab, "delete") && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteRecord(rec._id)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span className="hidden sm:inline">Delete</span>
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                      {filteredRecords.length === 0 && (
                        <tr>
                          <td
                            colSpan={3}
                            className="py-10 text-center text-xs text-slate-400"
                          >
                            No matching records found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          </>
          )}
        </main>
      </div>

      {/* Add / Edit Slide-Over Modal */}
      {modalOpen && currentConfig && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg h-full bg-white shadow-2xl border-l border-slate-200 flex flex-col"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  MongoDB Record
                </p>
                <h3 className="text-base font-black text-slate-900">
                  {editingRecord ? `Edit ${currentConfig.label}` : `New ${currentConfig.label}`}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSaveRecord}
              className="flex-1 overflow-y-auto p-6 space-y-4"
            >
              {currentConfig.fields.map((field) => (
                <div key={field.name}>
                  {field.type === "checkbox" ? (
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <input
                        type="checkbox"
                        checked={Boolean(formValues[field.name])}
                        onChange={(e) =>
                          setFormValues({
                            ...formValues,
                            [field.name]: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-[#064E3B]"
                      />
                      <span>{field.label}</span>
                    </label>
                  ) : (
                    <>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {field.label}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          rows={3}
                          required={field.required}
                          value={String(formValues[field.name] || "")}
                          onChange={(e) =>
                            setFormValues({
                              ...formValues,
                              [field.name]: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                        />
                      ) : field.type === "select" ? (
                        <select
                          value={String(formValues[field.name] || "")}
                          onChange={(e) =>
                            setFormValues({
                              ...formValues,
                              [field.name]: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-emerald-600"
                        >
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <div className="space-y-2">
                          {(field.name === "image" ||
                            field.name === "photo" ||
                            field.name === "heroImages" ||
                            field.name === "fileUrl" ||
                            field.name === "downloadUrl") && (
                            <div className="p-3 rounded-xl bg-slate-50 border border-dashed border-slate-300 space-y-2.5">
                              {Boolean(formValues[field.name]) &&
                                (field.name === "fileUrl" || field.name === "downloadUrl" ? (
                                  <a
                                    href={String(formValues[field.name])}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#064E3B] hover:bg-emerald-100 transition-colors"
                                  >
                                    <FileText className="w-4 h-4" />
                                    <span>View Uploaded PDF</span>
                                  </a>
                                ) : (
                                  <div className="relative w-full h-36 rounded-lg overflow-hidden bg-slate-200 border border-slate-200">
                                    <Image
                                      src={String(formValues[field.name]).split(",")[0].trim()}
                                      alt="Preview"
                                      fill
                                      sizes="400px"
                                      className="object-cover"
                                    />
                                  </div>
                                ))}
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#064E3B] hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer transition-colors">
                                  {uploadingField === field.name ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  ) : (
                                    <Upload className="w-3.5 h-3.5" />
                                  )}
                                  <span>
                                    {uploadingField === field.name
                                      ? field.name === "fileUrl" || field.name === "downloadUrl"
                                        ? "Uploading PDF..."
                                        : "Compressing & Uploading..."
                                      : field.name === "fileUrl" || field.name === "downloadUrl"
                                        ? "Upload PDF to AWS S3"
                                        : "Upload to AWS S3"}
                                  </span>
                                  <input
                                    type="file"
                                    accept={
                                      field.name === "fileUrl" || field.name === "downloadUrl"
                                        ? "application/pdf,.pdf"
                                        : "image/*,video/*"
                                    }
                                    disabled={uploadingField !== null}
                                    onChange={(e) => {
                                      const f = e.target.files?.[0];
                                      handleFileUpload(field.name, f);
                                      e.target.value = "";
                                    }}
                                    className="hidden"
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() => openMediaPicker(field.name)}
                                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-300 hover:border-emerald-500 text-slate-700 hover:text-[#064E3B] text-xs font-bold cursor-pointer transition-colors"
                                >
                                  <FolderOpen className="w-3.5 h-3.5" />
                                  <span>Choose from Library</span>
                                </button>
                                <span className="text-[10px] text-slate-500">
                                  {field.name === "fileUrl"
                                    ? "PDF up to 100 MB → AWS S3 / CloudFront"
                                    : "Auto-compressed WebP / MP4 → CloudFront"}
                                </span>
                              </div>
                              {uploadInfo && (
                                <p className="text-[11px] font-semibold text-emerald-700">
                                  {uploadInfo}
                                </p>
                              )}
                            </div>
                          )}
                          <input
                            type={field.type === "number" ? "number" : "text"}
                            required={field.required}
                            readOnly={field.name === "fileSize"}
                            value={String(formValues[field.name] ?? "")}
                            onChange={(e) => {
                              if (field.name === "fileSize") return;
                              setFormValues({
                                ...formValues,
                                [field.name]: e.target.value,
                              });
                            }}
                            placeholder={
                              field.name === "image" || field.name === "photo"
                                ? "Or paste image URL..."
                                : field.name === "fileSize"
                                  ? "Auto-detected on PDF upload"
                                  : ""
                            }
                            className={`w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none ${
                              field.name === "fileSize"
                                ? "bg-slate-100 text-slate-600 cursor-not-allowed"
                                : "focus:border-emerald-600"
                            }`}
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}

              <div className="pt-2">
                <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formValues.isPublished !== false}
                    onChange={(e) =>
                      setFormValues((prev) => ({
                        ...prev,
                        isPublished: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 accent-[#064E3B]"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Publish on Public Website
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Uncheck to save as a hidden Draft until ready to publish.
                    </p>
                  </div>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPreviewRecord({
                      _id: editingRecord?._id || "preview",
                      ...formValues,
                    } as CmsRecord)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-[#064E3B] border border-emerald-200 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs cursor-pointer disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save to MongoDB"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Content Item Preview Modal */}
      {previewRecord && currentConfig && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewRecord(null)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#064E3B]">
                  {currentConfig.label} Preview
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    previewRecord.isPublished === false
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  }`}
                >
                  {previewRecord.isPublished === false ? "Draft (Hidden)" : "Published"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewRecord(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              {Boolean(previewRecord.image || previewRecord.photo) && (
                <div className="relative w-full h-56 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={String(previewRecord.image || previewRecord.photo)}
                    alt={String(previewRecord[currentConfig.titleField] || "Preview")}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div>
                {Boolean(currentConfig.badgeField && previewRecord[currentConfig.badgeField]) && (
                  <span className="inline-block text-[11px] font-bold text-[#064E3B] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 mb-2">
                    {String(previewRecord[currentConfig.badgeField!])}
                  </span>
                )}
                <h3 className="text-xl font-black text-slate-900">
                  {String(previewRecord[currentConfig.titleField] || "Untitled")}
                </h3>
                {Boolean(previewRecord[currentConfig.subtitleField]) && (
                  <p className="text-xs font-semibold text-slate-500 mt-1">
                    {String(previewRecord[currentConfig.subtitleField])}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                {currentConfig.fields
                  .filter(
                    (f) =>
                      f.name !== currentConfig.titleField &&
                      f.name !== "image" &&
                      f.name !== "photo" &&
                      previewRecord[f.name] !== undefined &&
                      previewRecord[f.name] !== ""
                  )
                  .map((f) => (
                    <div
                      key={f.name}
                      className={`p-3 rounded-xl bg-slate-50 border border-slate-200/70 ${
                        f.type === "textarea" ? "sm:col-span-2" : ""
                      }`}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {f.label}
                      </p>
                      <p className="text-xs text-slate-800 mt-1 whitespace-pre-line break-words">
                        {Array.isArray(previewRecord[f.name])
                          ? (previewRecord[f.name] as string[]).join(", ")
                          : String(previewRecord[f.name])}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit User Modal (Super Admin Only) */}
      {userModalOpen && isSuperAdmin && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl overflow-y-auto flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  User &amp; Role Management
                </p>
                <h3 className="text-base font-black text-slate-900">
                  {editingUser ? "Edit Admin User" : "Add New User"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setUserModalOpen(false)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="p-6 space-y-4 flex-1">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={userForm.name}
                  onChange={(e) =>
                    setUserForm({ ...userForm, name: e.target.value })
                  }
                  placeholder="e.g., Muhammed Salih"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={userForm.email}
                  onChange={(e) =>
                    setUserForm({ ...userForm, email: e.target.value })
                  }
                  placeholder="user@ppmhss.edu"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {editingUser
                    ? "New Password (leave blank to keep current)"
                    : "Password (min 6 chars) *"}
                </label>
                <input
                  type="password"
                  required={!editingUser}
                  minLength={editingUser ? undefined : 6}
                  value={userForm.password}
                  onChange={(e) =>
                    setUserForm({ ...userForm, password: e.target.value })
                  }
                  placeholder={editingUser ? "••••••••" : "Enter password"}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Assigned Role *
                </label>
                <select
                  value={userForm.role}
                  onChange={(e) =>
                    setUserForm({
                      ...userForm,
                      role: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-emerald-600"
                >
                  {rolesList.map((r) => (
                    <option key={r._id} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 mt-1">
                  {rolesList.find((r) => r.name === userForm.role)?.description || ""}
                </p>
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={userForm.isActive}
                  onChange={(e) =>
                    setUserForm({ ...userForm, isActive: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#064E3B]"
                />
                <span className="text-xs font-semibold text-slate-700">
                  Account Active (allow login)
                </span>
              </label>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setUserModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingUser}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs cursor-pointer disabled:opacity-60"
                >
                  {savingUser
                    ? "Saving..."
                    : editingUser
                    ? "Update User"
                    : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create / Edit Role & Rules Modal (Super Admin Only) */}
      {roleModalOpen && isSuperAdmin && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl overflow-y-auto flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Role &amp; Permission Rules
                </p>
                <h3 className="text-base font-black text-slate-900">
                  {editingRole ? `Edit Role: ${editingRole.name}` : "Create Custom Role"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRoleModalOpen(false)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveRole} className="p-6 space-y-4 flex-1">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Role Name *
                </label>
                <input
                  type="text"
                  required
                  value={roleForm.name}
                  onChange={(e) =>
                    setRoleForm({ ...roleForm, name: e.target.value })
                  }
                  placeholder="e.g., Sports Coordinator"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={roleForm.description}
                  onChange={(e) =>
                    setRoleForm({ ...roleForm, description: e.target.value })
                  }
                  placeholder="e.g., Can manage Sports news, gallery & clubs"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700">
                    Section Rules (View / Add / Edit / Delete)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const allRules: Record<string, SectionRule> = {};
                        [...(Object.keys(TAB_CONFIG) as string[]), "inquiries"].forEach((k) => {
                          allRules[k] = { view: true, add: true, edit: true, delete: true };
                        });
                        setRoleForm({ ...roleForm, rules: allRules });
                      }}
                      className="text-[11px] font-bold text-[#064E3B] hover:underline cursor-pointer"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRoleForm({ ...roleForm, rules: {} })
                      }
                      className="text-[11px] font-bold text-slate-500 hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 overflow-hidden max-h-80 overflow-y-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 text-[10px] font-bold uppercase text-slate-500">
                      <tr>
                        <th className="py-2 px-3">Section</th>
                        <th className="py-2 px-2 text-center">View</th>
                        <th className="py-2 px-2 text-center">Add</th>
                        <th className="py-2 px-2 text-center">Edit</th>
                        <th className="py-2 px-2 text-center">Del</th>
                        <th className="py-2 px-2 text-center">All</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {[
                        ...(Object.keys(TAB_CONFIG) as CollectionTabKey[]).map((key) => ({
                          key,
                          label: TAB_CONFIG[key].label,
                        })),
                        { key: "inquiries", label: "Inquiries Inbox" },
                      ].map(({ key, label }) => {
                        const r = roleForm.rules[key] || {
                          view: false,
                          add: false,
                          edit: false,
                          delete: false,
                        };
                        const allOn = r.view && r.add && r.edit && r.delete;
                        return (
                          <tr key={key} className="hover:bg-slate-50/70">
                            <td className="py-2 px-3 font-semibold text-slate-700 truncate max-w-[140px]">
                              {label}
                            </td>
                            {(["view", "add", "edit", "delete"] as const).map((act) => (
                              <td key={act} className="py-2 px-2 text-center">
                                <input
                                  type="checkbox"
                                  checked={r[act]}
                                  onChange={() => toggleRuleAction(key, act)}
                                  className="w-3.5 h-3.5 accent-[#064E3B] cursor-pointer"
                                />
                              </td>
                            ))}
                            <td className="py-2 px-2 text-center">
                              <input
                                type="checkbox"
                                checked={allOn}
                                onChange={() => toggleAllRowActions(key)}
                                className="w-3.5 h-3.5 accent-amber-600 cursor-pointer"
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={roleForm.canManageSettings}
                  onChange={(e) =>
                    setRoleForm({
                      ...roleForm,
                      canManageSettings: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[#064E3B]"
                />
                <span className="text-xs font-semibold text-slate-700">
                  Allow editing Site Settings &amp; Urgent Banner
                </span>
              </label>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRoleModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingRole}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs cursor-pointer disabled:opacity-60"
                >
                  {savingRole
                    ? "Saving..."
                    : editingRole
                    ? "Save Role Rules"
                    : "Create Role"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Self-Service Change Password Modal */}
      {pwdModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Account Security
                </p>
                <h3 className="text-base font-black text-slate-900">
                  Change My Password
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPwdModalOpen(false)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Current Password *
                </label>
                <input
                  type="password"
                  required
                  value={pwdForm.currentPassword}
                  onChange={(e) =>
                    setPwdForm({ ...pwdForm, currentPassword: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  New Password (min 6 chars) *
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={pwdForm.newPassword}
                  onChange={(e) =>
                    setPwdForm({ ...pwdForm, newPassword: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Confirm New Password *
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={pwdForm.confirmPassword}
                  onChange={(e) =>
                    setPwdForm({ ...pwdForm, confirmPassword: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPwdModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPwd}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#064E3B] hover:bg-emerald-700 text-white shadow-xs cursor-pointer disabled:opacity-60"
                >
                  {savingPwd ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Media Library Picker Modal */}
      {pickerTargetField && (
        <div className="fixed inset-0 z-[60] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-4xl max-h-[85vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  AWS S3 / CloudFront Library
                </p>
                <h3 className="text-base font-black text-slate-900">
                  Select Existing Media
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={mediaSearch}
                  onChange={(e) => setMediaSearch(e.target.value)}
                  placeholder="Search files..."
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-emerald-600"
                />
                <button
                  type="button"
                  onClick={() => setPickerTargetField(null)}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto flex-1">
              {mediaLoading ? (
                <div className="py-12 text-center text-xs text-slate-500">
                  Loading S3 library...
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {mediaLibrary
                    .filter((item) => {
                      if (pickerFilterType !== "all" && item.type !== pickerFilterType) {
                        return false;
                      }
                      if (
                        mediaSearch.trim() &&
                        !item.fileName.toLowerCase().includes(mediaSearch.toLowerCase()) &&
                        !item.folder.toLowerCase().includes(mediaSearch.toLowerCase())
                      ) {
                        return false;
                      }
                      return true;
                    })
                    .map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => handlePickMediaItem(item)}
                        className="group text-left rounded-xl border border-slate-200 hover:border-emerald-500 overflow-hidden bg-white shadow-2xs hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="relative h-28 bg-slate-100 flex items-center justify-center">
                          {item.type === "image" ? (
                            <Image
                              src={item.url}
                              alt={item.fileName}
                              fill
                              sizes="200px"
                              className="object-cover group-hover:scale-105 transition-transform"
                            />
                          ) : item.type === "pdf" ? (
                            <FileText className="w-8 h-8 text-[#064E3B]" />
                          ) : (
                            <Film className="w-8 h-8 text-slate-700" />
                          )}
                        </div>
                        <div className="p-2">
                          <p className="text-[11px] font-bold text-slate-800 truncate">
                            {item.fileName}
                          </p>
                          <p className="text-[10px] text-slate-500">{item.folder}</p>
                        </div>
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
