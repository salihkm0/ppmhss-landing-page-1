const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "" },
    permissions: { type: [String], default: [] },
    rules: { type: mongoose.Schema.Types.Mixed, default: {} },
    canManageUsers: { type: Boolean, default: false },
    canManageSettings: { type: Boolean, default: false },
    isSystem: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const adminUserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, default: "Viewer" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const newsEventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    date: { type: String, required: true },
    category: {
      type: String,
      enum: ["Academics", "Sports", "Arts", "Notice", "Golden Jubilee"],
      default: "Academics",
    },
    summary: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, required: true },
    isUrgent: { type: Boolean, default: false },
    expiresAt: { type: String, default: "" },
    isArchived: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const awardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    year: { type: String, required: true },
    awardedBy: { type: String, required: true },
    category: {
      type: String,
      enum: ["Academic", "Environment", "Civic & Youth", "Arts & Sports"],
      default: "Academic",
    },
    description: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["Campus", "Academics", "Sports", "Arts & Culture", "Events & Celebrations"],
      default: "Campus",
    },
    image: { type: String, required: true },
    aspectRatio: {
      type: String,
      enum: ["portrait", "landscape", "square"],
      default: "landscape",
    },
    description: { type: String, default: "" },
    date: { type: String, default: "2026" },
  },
  { timestamps: true }
);

const academicStreamSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    code: { type: String, required: true },
    level: {
      type: String,
      enum: ["High School", "Higher Secondary"],
      default: "Higher Secondary",
    },
    subjects: [{ type: String }],
    careerProspects: [{ type: String }],
    description: { type: String, required: true },
    intakeCapacity: { type: String, required: true },
    features: [{ type: String }],
    image: { type: String, required: true },
    badgeColor: { type: String, default: "navy" },
  },
  { timestamps: true }
);

const leadershipMessageSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    role: { type: String, required: true },
    name: { type: String, required: true },
    title: { type: String, required: true },
    image: { type: String, required: true },
    shortQuote: { type: String, required: true },
    fullMessage: [{ type: String }],
    designationNote: { type: String, required: true },
  },
  { timestamps: true }
);

const facultySchema = new mongoose.Schema(
  {
    wing: {
      type: String,
      enum: ["High School", "Higher Secondary"],
      required: true,
    },
    name: { type: String, required: true },
    designation: { type: String, required: true },
    department: { type: String, required: true },
    qualification: { type: String, required: true },
    experienceYears: { type: Number, default: 5 },
    isFormer: { type: Boolean, default: false },
    tenure: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

const facilitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    features: [{ type: String }],
    image: { type: String, required: true },
  },
  { timestamps: true }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    urgentBannerActive: { type: Boolean, default: true },
    urgentBannerTitle: { type: String, default: "Urgent Announcement" },
    urgentBannerText: {
      type: String,
      default:
        "Golden Jubilee Commemorative Global Alumni Meet registrations now open! All alumni are invited to register.",
    },
    urgentBannerLink: { type: String, default: "/alumni" },
    urgentBannerLinkLabel: { type: String, default: "Alumni Registration →" },
    schoolCode: { type: String, default: "18083" },
    contactPhoneHS: { type: String, default: "+91 483 2711374" },
    contactPhoneHSE: { type: String, default: "+91 483 2714174" },
    whatsappNumber: { type: String, default: "+91 483 2711374" },
    contactEmail: { type: String, default: "ppmhss@gmail.com" },
    address: {
      type: String,
      default: "Kottukkara, Kondotty, Malappuram District, Kerala – 673638, India",
    },
    // Hero Section
    heroTitleLine1: { type: String, default: "Inspiring Minds." },
    heroTitleLine2: { type: String, default: "Shaping Tomorrow’s Leaders." },
    heroSubtitle: {
      type: String,
      default: "P.P.M.H.S.S. Kottukkara — Inclusive, value-grounded education for Classes 8 to 12.",
    },
    heroStage2Title1: { type: String, default: "71+ Smart Classrooms." },
    heroStage2Title2: { type: String, default: "One Vibrant Community." },
    statYearsValue: { type: String, default: "50+" },
    statYearsLabel: { type: String, default: "Years of Heritage" },
    statStudentsValue: { type: String, default: "4,500+" },
    statStudentsLabel: { type: String, default: "Scholars Enrolled" },
    statFacultyValue: { type: String, default: "160+" },
    statFacultyLabel: { type: String, default: "Faculty & Mentors" },
    statDivisionsValue: { type: String, default: "71+" },
    statDivisionsLabel: { type: String, default: "Class Divisions" },
    // 50-Year Heritage (Legacy Snapshot)
    legacyHeading: { type: String, default: "Our 50-Year Heritage" },
    legacySubheading: {
      type: String,
      default: "A Half-Century of Illuminating Minds & Nurturing Values.",
    },
    legacyParagraph1: {
      type: String,
      default:
        "In 1976, the visionaries of the Nediyiruppu Muslim Educational Association established P.P.M.H.S.S. Kottukkara with a clear purpose: providing quality, value-based education accessible to all children of the community.",
    },
    legacyParagraph2: {
      type: String,
      default:
        "From an initial enrollment of 112 students in three classrooms, our campus has flourished into one of Malappuram district’s premier institutions, today welcoming over 4,500 students annually across High School and Higher Secondary Science, Computer Science, Commerce, and Humanities.",
    },
    legacyImage: {
      type: String,
      default: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797356607834-0fe1818c415e.webp",
    },
    legacyAlumniCount: { type: String, default: "45,000+" },
    legacyBannerTitle: {
      type: String,
      default: "71+ Digitally Enabled Classrooms & Modern Laboratories",
    },
    // About Us & Management Association
    aboutOriginHeading: {
      type: String,
      default: "From 112 Students to a Regional Educational Center",
    },
    aboutOriginBody: {
      type: String,
      default:
        "In 1976, rural Kottukkara lacked secondary school facilities for local children. Families often had to travel long distances or discontinue schooling early, affecting young girls and underprivileged students.\n\nMoved by this need, community elders established the Nediyiruppu Muslim Educational Association in tribute to the venerable Panakkad Pookoyathangal. The school commenced operations with three classrooms and 112 students.\n\nThrough persistent community support and dedicated faculty, the institution expanded steadily. In 2000, it attained Higher Secondary status, adding Science, Computer Science, Commerce, and Sociology streams to empower local youth.",
    },
    aboutOriginImage: {
      type: String,
      default: "https://ppmhsskottukkara.com/wp-content/uploads/2018/08/1-768x363.jpg",
    },
    associationName: {
      type: String,
      default: "Nediyiruppu Muslim Educational Association",
    },
    associationDescription: {
      type: String,
      default:
        "Registered under the Societies Registration Act 1860 (Reg. No. S. 22/75), the Association has guided P.P.M.H.S.S. Kottukkara with transparency, community accountability, and dedication to educational progress.",
    },
    associationPillar1Title: { type: String, default: "Inclusive Community Access" },
    associationPillar1Desc: {
      type: String,
      default:
        "Welcoming students of all communities, social strata, and backgrounds into a harmonious atmosphere.",
    },
    associationPillar2Title: { type: String, default: "Continuous Reinvestment" },
    associationPillar2Desc: {
      type: String,
      default:
        "Resources consistently directed toward modern laboratories, digital classrooms, and student welfare.",
    },
    // Extended Home & Footer Editorial Content
    heroSliderImages: { type: [String], default: [] },
    heroStoryTitle: {
      type: String,
      default: "Every student has a story. Let's help them shape it.",
    },
    heroStorySubtitle: {
      type: String,
      default:
        "A place where learning goes beyond classrooms, where curiosity is encouraged, values are nurtured, and every student gets the opportunity to discover their potential.",
    },
    visionSummary: {
      type: String,
      default:
        "To provide quality education for everyone and uphold high standards of learning, creating opportunities for individuals and communities to progress.",
    },
    visionImage: {
      type: String,
      default: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797356631067-f8e79f982504.webp",
    },
    missionSummary: {
      type: String,
      default:
        "To provide value-based education that helps students discover their aptitudes, recognize their potential, and develop confidence and creative thinking skills.",
    },
    missionImage: {
      type: String,
      default: "https://d3bhuj7cikhbqd.cloudfront.net/school-website-media/settings/1797356596061-b9bca1f269c3.webp",
    },
    coreValuesList: {
      type: String,
      default: "Knowledge, Confidence, Creativity, Inclusivity, Integrity",
    },
    campusHighlightImage: { type: String, default: "/frames/frame_045.jpg" },
    beyondClassroomSubtitle: {
      type: String,
      default:
        "Some of the most meaningful lessons happen outside textbooks. Through participation, collaboration, and shared experiences, students discover new interests and grow with others.",
    },
    progressSubtitle: {
      type: String,
      default:
        "Behind every milestone are students who work hard, teachers who guide them, and families who support their journey. We celebrate the academic accomplishments, talents, and contributions that make our school community proud.",
    },
    footerTagline: {
      type: String,
      default: "Learning with purpose. Growing together. Since 1976.",
    },
    footerAbout: {
      type: String,
      default:
        "P.P.M.H.S.S. Kottukkara is an educational institution established in 1976 under Nediyiruppu Muslim Educational Association. We remain committed to quality education, inclusive learning, and the development of responsible individuals.",
    },
    // Global SEO & OpenGraph
    seoSiteTitle: {
      type: String,
      default:
        "P.P.M.H.S.S. Kottukkara | 50 Years of Educational Excellence (Estd. 1976)",
    },
    seoSiteDescription: {
      type: String,
      default:
        "Panakkad Pookoyathangal Memorial Higher Secondary School (P.P.M.H.S.S. Kottukkara), Malappuram, Kerala. Celebrating 50 golden years of educational service under Nediyiruppu MEA. High School & Higher Secondary streams (Science, Computer Science, Commerce, Humanities).",
    },
    seoKeywords: {
      type: String,
      default:
        "PPMHSS Kottukkara, Panakkad Pookoyathangal Memorial Higher Secondary School, Kottukkara school, Kondotty schools, Malappuram higher secondary school, Nediyiruppu MEA, School code 18083, DHSE Kerala, KBPE Kerala, Golden Jubilee 1976-2026",
    },
    seoOgImage: {
      type: String,
      default: "/images/school-logo.jpg",
    },
    seoSiteUrl: {
      type: String,
      default: "https://ppmhsskottukkara.com",
    },
    seoGoogleVerification: {
      type: String,
      default: "Mc-HQi3R-QVfFB7SJDfDcssVKOhn2x1bbwsH86T6Uck",
    },
  },
  { timestamps: true }
);

const timelineMilestoneSchema = new mongoose.Schema(
  {
    year: { type: String, required: true },
    tag: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

const ptaMemberSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    name: { type: String, required: true },
    designation: { type: String, required: true },
    category: {
      type: String,
      enum: ["Executive", "Parent Representative", "Teacher Representative"],
      default: "Executive",
    },
    image: { type: String, default: "" },
    contact: { type: String, default: "" },
  },
  { timestamps: true }
);

const calendarEventSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    month: { type: String, required: true },
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["Exam", "Holiday", "Event", "Meeting", "Academic"],
      default: "Academic",
    },
    description: { type: String, required: true },
    isImportant: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const syllabusDocumentSchema = new mongoose.Schema(
  {
    className: { type: String, required: true },
    subject: { type: String, required: true },
    academicYear: { type: String, default: "2025–2026" },
    fileSize: { type: String, default: "1.2 MB" },
    fileType: { type: String, default: "PDF" },
    downloadUrl: { type: String, default: "#" },
  },
  { timestamps: true }
);

const scholarshipSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    provider: { type: String, required: true },
    targetGroup: { type: String, required: true },
    benefitAmount: { type: String, required: true },
    eligibility: [{ type: String }],
    deadline: { type: String, required: true },
    applicationMode: { type: String, required: true },
    fileUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

const resourceItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["Circular", "Exam Time Table", "Form", "Question Paper", "Worksheet"],
      default: "Question Paper",
    },
    classLevel: { type: String, default: "Class 10 / 12" },
    year: { type: String, default: "2025" },
    datePublished: { type: String, default: "2026" },
    fileSize: { type: String, default: "1.5 MB" },
    fileType: { type: String, default: "PDF" },
    fileUrl: { type: String, default: "" },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

const schoolClubSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    coordinator: { type: String, required: true },
    membersCount: { type: String, required: true },
    description: { type: String, required: true },
    activities: [{ type: String }],
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

const academicTopperSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    year: { type: String, required: true },
    stream: { type: String, required: true },
    achievement: { type: String, required: true },
    score: { type: String, required: true },
    photo: { type: String, required: true },
    aspiration: { type: String, default: "" },
  },
  { timestamps: true }
);

const alumniProfileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    batch: { type: String, required: true },
    stream: { type: String, required: true },
    currentRole: { type: String, required: true },
    organization: { type: String, required: true },
    location: { type: String, required: true },
    testimonial: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

const faqItemSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { timestamps: true }
);

const inquirySubmissionSchema = new mongoose.Schema(
  {
    referenceId: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: ["Admission", "Alumni", "Contact"],
      required: true,
    },
    name: { type: String, required: true },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    sectionOrBatch: { type: String, default: "" },
    organizationOrSchool: { type: String, default: "" },
    location: { type: String, default: "" },
    message: { type: String, default: "" },
    status: {
      type: String,
      enum: ["New", "Reviewed", "Contacted", "Archived"],
      default: "New",
    },
  },
  { timestamps: true }
);

const auditLogSchema = new mongoose.Schema(
  {
    actorId: { type: String, default: "" },
    actorName: { type: String, required: true },
    actorEmail: { type: String, required: true },
    actorRole: { type: String, required: true },
    action: {
      type: String,
      enum: ["CREATE", "UPDATE", "DELETE", "UPLOAD"],
      required: true,
    },
    section: { type: String, required: true },
    targetId: { type: String, default: "" },
    targetLabel: { type: String, default: "" },
  },
  { timestamps: true }
);

const mediaAssetSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    url: { type: String, required: true },
    fileName: { type: String, required: true },
    folder: { type: String, default: "general" },
    type: { type: String, enum: ["image", "video", "pdf"], default: "image" },
    visibility: { type: String, enum: ["public", "private"], default: "public" },
    size: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const governanceMemberSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      enum: ["Management Committee", "Former Principal", "Former Headmaster"],
      default: "Management Committee",
    },
    name: { type: String, required: true },
    role: { type: String, required: true },
    tenure: { type: String, default: "" },
    qualificationOrNote: { type: String, default: "" },
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    date: { type: String, required: true },
    body: { type: String, required: true },
    isUrgent: { type: Boolean, default: false },
    expiresAt: { type: String, default: "" },
    isArchived: { type: Boolean, default: false },
    attachmentUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

const pageContentSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    pageName: { type: String, required: true, trim: true },
    badge: { type: String, default: "" },
    title: { type: String, default: "" },
    highlightedText: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    heroImages: { type: [String], default: [] },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    metaKeywords: { type: String, default: "" },
  },
  { timestamps: true }
);

// Support Publish / Unpublish (Draft) workflow across all public CMS collections
[
  noticeSchema,
  pageContentSchema,
  newsEventSchema,
  awardSchema,
  galleryItemSchema,
  academicStreamSchema,
  leadershipMessageSchema,
  facultySchema,
  facilitySchema,
  timelineMilestoneSchema,
  ptaMemberSchema,
  calendarEventSchema,
  syllabusDocumentSchema,
  scholarshipSchema,
  resourceItemSchema,
  schoolClubSchema,
  academicTopperSchema,
  alumniProfileSchema,
  faqItemSchema,
  governanceMemberSchema,
].forEach((schema) => {
  schema.add({ isPublished: { type: Boolean, default: true } });
});

module.exports = {
  NoticeItem: mongoose.model("NoticeItem", noticeSchema),
  PageContent: mongoose.model("PageContent", pageContentSchema),
  Role: mongoose.model("Role", roleSchema),
  AdminUser: mongoose.model("AdminUser", adminUserSchema),
  GovernanceMember: mongoose.model("GovernanceMember", governanceMemberSchema),
  MediaAsset: mongoose.model("MediaAsset", mediaAssetSchema),
  InquirySubmission: mongoose.model("InquirySubmission", inquirySubmissionSchema),
  AuditLog: mongoose.model("AuditLog", auditLogSchema),
  NewsEvent: mongoose.model("NewsEvent", newsEventSchema),
  Award: mongoose.model("Award", awardSchema),
  GalleryItem: mongoose.model("GalleryItem", galleryItemSchema),
  AcademicStream: mongoose.model("AcademicStream", academicStreamSchema),
  LeadershipMessage: mongoose.model("LeadershipMessage", leadershipMessageSchema),
  Faculty: mongoose.model("Faculty", facultySchema),
  Facility: mongoose.model("Facility", facilitySchema),
  SiteSettings: mongoose.model("SiteSettings", siteSettingsSchema),
  TimelineMilestone: mongoose.model("TimelineMilestone", timelineMilestoneSchema),
  PTAMember: mongoose.model("PTAMember", ptaMemberSchema),
  CalendarEvent: mongoose.model("CalendarEvent", calendarEventSchema),
  SyllabusDocument: mongoose.model("SyllabusDocument", syllabusDocumentSchema),
  Scholarship: mongoose.model("Scholarship", scholarshipSchema),
  ResourceItem: mongoose.model("ResourceItem", resourceItemSchema),
  SchoolClub: mongoose.model("SchoolClub", schoolClubSchema),
  AcademicTopper: mongoose.model("AcademicTopper", academicTopperSchema),
  AlumniProfile: mongoose.model("AlumniProfile", alumniProfileSchema),
  FaqItem: mongoose.model("FaqItem", faqItemSchema),
};

