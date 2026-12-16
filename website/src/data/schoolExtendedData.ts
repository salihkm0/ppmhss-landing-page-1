export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  section: "High School" | "Higher Secondary";
  qualification: string;
  experienceYears: number;
  image: string;
  email?: string;
}

export interface PTAMember {
  role: string;
  name: string;
  designation: string;
  contact?: string;
  category: "Executive" | "Parent Representative" | "Teacher Representative";
}

export interface CalendarEvent {
  id: string;
  date: string;
  month: string;
  title: string;
  category: "Exam" | "Holiday" | "Event" | "Meeting" | "Academic";
  description: string;
  isImportant?: boolean;
}

export interface SyllabusDocument {
  id: string;
  className: string;
  subject: string;
  academicYear: string;
  fileSize: string;
  fileType: string;
  downloadUrl: string;
}

export interface ScholarshipItem {
  id: string;
  title: string;
  provider: "Government of Kerala" | "Central Government" | "School & Alumni Endowment";
  targetGroup: string;
  benefitAmount: string;
  eligibility: string[];
  deadline: string;
  applicationMode: string;
  formDownloadUrl: string;
}

export interface DownloadResource {
  id: string;
  title: string;
  category: "Circular" | "Exam Time Table" | "Form" | "Question Paper" | "Worksheet";
  subCategory?: string;
  classLevel?: string;
  year?: string;
  datePublished: string;
  fileSize: string;
  fileType: string;
  description: string;
}

export interface ClubItem {
  id: string;
  name: string;
  coordinator: string;
  membersCount: string;
  description: string;
  activities: string[];
  badgeColor: string;
  iconName: string;
  image?: string;
}

export interface AcademicTopper {
  name: string;
  year: string;
  stream: string;
  achievement: string;
  score: string;
  photo: string;
  aspiration: string;
}

export interface AlumniProfile {
  name: string;
  batch: string;
  stream: string;
  currentRole: string;
  organization: string;
  location: string;
  testimonial: string;
  image: string;
}

// -------------------------------------------------------------
// 1. ADMINISTRATION & PTA DATA
// -------------------------------------------------------------
export const PTA_COMMITTEE: PTAMember[] = [
  {
    role: "PTA President",
    name: "Janab P.K. Abdul Majeed",
    designation: "Elected Parent Representative & Social Activist",
    contact: "+91 94471 23456",
    category: "Executive"
  },
  {
    role: "PTA Secretary (Ex-Officio)",
    name: "K.T. Hamza Master",
    designation: "Headmaster, High School Section",
    contact: "+91 483 2711374",
    category: "Executive"
  },
  {
    role: "PTA Vice President",
    name: "Dr. K. Sujatha",
    designation: "Associate Professor & Parent Representative",
    contact: "+91 98460 78901",
    category: "Executive"
  },
  {
    role: "Joint Secretary",
    name: "Sri. C.P. Usman",
    designation: "Senior Teacher (High School)",
    contact: "+91 94472 45678",
    category: "Teacher Representative"
  },
  {
    role: "Executive Member (HSE Parent)",
    name: "Adv. Mohammed Musthafa",
    designation: "High Court Advocate & Parent",
    category: "Parent Representative"
  },
  {
    role: "Executive Member (HS Parent)",
    name: "Smt. Fathima Zohra",
    designation: "Health Inspector & Parent",
    category: "Parent Representative"
  },
  {
    role: "Executive Member (Teacher)",
    name: "Smt. V. Sreelatha",
    designation: "HSST Mathematics (Higher Secondary)",
    category: "Teacher Representative"
  },
  {
    role: "Executive Member (Teacher)",
    name: "Sri. K.V. Basheer",
    designation: "HST Physical Science",
    category: "Teacher Representative"
  }
];

export const PTA_ACTIVITIES = [
  {
    title: "Student Welfare & Merit Scholarships",
    description: "Financing annual merit awards, uniforms, and study kits for economically deserving students."
  },
  {
    title: "Infrastructure Augmentation",
    description: "Active co-sponsorship of smart classrooms, drinking water purification plants, and campus greening."
  },
  {
    title: "Parent Counseling & Academic Reviews",
    description: "Term-wise open house conferences connecting parents directly with subject mentors."
  },
  {
    title: "Campus Safety & Transport Supervision",
    description: "Monitoring school bus fleets, pedestrian road safety, and cafeteria nutritional standards."
  }
];

// -------------------------------------------------------------
// 2. FACULTY ROSTERS
// -------------------------------------------------------------
export const HIGH_SCHOOL_FACULTY: FacultyMember[] = [
  {
    id: "hs-1",
    name: "K.T. Hamza Master",
    designation: "Headmaster & Senior Faculty",
    department: "Administration & Social Science",
    section: "High School",
    qualification: "M.A. (History), B.Ed., M.Ed.",
    experienceYears: 28,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hs-2",
    name: "K.V. Basheer Master",
    designation: "HST Physical Science",
    department: "Science",
    section: "High School",
    qualification: "M.Sc. (Physics), B.Ed.",
    experienceYears: 22,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hs-3",
    name: "Smt. R. Jayasree",
    designation: "HST Natural Science",
    department: "Science",
    section: "High School",
    qualification: "M.Sc. (Zoology), B.Ed., SET",
    experienceYears: 19,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hs-4",
    name: "Sri. C.P. Usman",
    designation: "HST Mathematics",
    department: "Mathematics",
    section: "High School",
    qualification: "M.Sc. (Mathematics), B.Ed.",
    experienceYears: 21,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hs-5",
    name: "Smt. M. Naseera",
    designation: "HST English",
    department: "Languages",
    section: "High School",
    qualification: "M.A. (English Literature), B.Ed., CELTA",
    experienceYears: 16,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hs-6",
    name: "Sri. P. Mujeeb Rahman",
    designation: "HST Social Science",
    department: "Social Sciences",
    section: "High School",
    qualification: "M.A. (Political Science), B.Ed.",
    experienceYears: 18,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hs-7",
    name: "Janab Abdul Gafoor Moulavi",
    designation: "HST Arabic",
    department: "Languages",
    section: "High School",
    qualification: "M.A. (Arabic), Afzal-ul-Ulama, B.Ed.",
    experienceYears: 24,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hs-8",
    name: "Sri. K. Ramesh",
    designation: "Physical Education Teacher",
    department: "Physical Education",
    section: "High School",
    qualification: "M.P.Ed., NIS Coach",
    experienceYears: 15,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
  }
];

export const HIGHER_SECONDARY_FACULTY: FacultyMember[] = [
  {
    id: "hse-1",
    name: "Dr. Abdul Rasheed P.",
    designation: "Principal & HSST Physics",
    department: "Science",
    section: "Higher Secondary",
    qualification: "M.Sc. (Physics), Ph.D., B.Ed., SET",
    experienceYears: 26,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hse-2",
    name: "Dr. T.K. Sajitha",
    designation: "HSST Chemistry",
    department: "Science",
    section: "Higher Secondary",
    qualification: "M.Sc., Ph.D. (Applied Chemistry), B.Ed., NET",
    experienceYears: 18,
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hse-3",
    name: "Smt. V. Sreelatha",
    designation: "HSST Mathematics",
    department: "Mathematics",
    section: "Higher Secondary",
    qualification: "M.Sc. (Mathematics), B.Ed., SET",
    experienceYears: 20,
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hse-4",
    name: "Sri. Mohammed Shafi K.",
    designation: "HSST Computer Science",
    department: "Computer Applications",
    section: "Higher Secondary",
    qualification: "M.C.A., M.Tech. (CSE), B.Ed.",
    experienceYears: 14,
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hse-5",
    name: "Sri. P.V. Unnikrishnan",
    designation: "HSST Commerce & Accountancy",
    department: "Commerce",
    section: "Higher Secondary",
    qualification: "M.Com., M.Phil., B.Ed., NET",
    experienceYears: 22,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hse-6",
    name: "Smt. K. Shahina",
    designation: "HSST Economics",
    department: "Humanities & Commerce",
    section: "Higher Secondary",
    qualification: "M.A. (Economics), B.Ed., SET",
    experienceYears: 16,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hse-7",
    name: "Sri. E.K. Musthafa",
    designation: "HSST Political Science",
    department: "Humanities",
    section: "Higher Secondary",
    qualification: "M.A., M.Ed., SET",
    experienceYears: 19,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "hse-8",
    name: "Smt. Deepa Menon",
    designation: "HSST English",
    department: "Languages",
    section: "Higher Secondary",
    qualification: "M.A. (English), B.Ed., SET",
    experienceYears: 15,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
  }
];

// -------------------------------------------------------------
// 3. ACADEMIC CALENDAR & KEY DATES
// -------------------------------------------------------------
export const ACADEMIC_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "cal-1",
    date: "June 2, 2025",
    month: "June 2025",
    title: "School Reopening Day (Praveshanotsavam)",
    category: "Academic",
    description: "Grand welcoming celebration for Standards 8, 9, 10, and second-year Higher Secondary scholars.",
    isImportant: true
  },
  {
    id: "cal-2",
    date: "June 16, 2025",
    month: "June 2025",
    title: "Commencement of Plus One Classes",
    category: "Academic",
    description: "Orientation ceremony for newly admitted Standard 11 (HSE) students across all 4 streams."
  },
  {
    id: "cal-3",
    date: "August 15, 2025",
    month: "August 2025",
    title: "Independence Day & NCC/SPC Parade",
    category: "Event",
    description: "Flag hoisting by School Manager, march past by cadets, and patriotic cultural presentations.",
    isImportant: true
  },
  {
    id: "cal-4",
    date: "August 28 – September 7, 2025",
    month: "August–Sept 2025",
    title: "First Terminal (Onam) Examinations",
    category: "Exam",
    description: "State-wide common evaluation for Standards 8 to 12 followed by Onam vacation.",
    isImportant: true
  },
  {
    id: "cal-5",
    date: "October 10 – 12, 2025",
    month: "October 2025",
    title: "School Kalolsavam (Cultural Festival)",
    category: "Event",
    description: "3-day inter-house competition in Oppana, Daffmuttu, Mappilappattu, drama, and light music."
  },
  {
    id: "cal-6",
    date: "November 5 – 7, 2025",
    month: "November 2025",
    title: "Annual Sports & Athletics Meet",
    category: "Event",
    description: "Track and field events on the school sports arena for High School and Higher Secondary houses."
  },
  {
    id: "cal-7",
    date: "December 15 – 23, 2025",
    month: "December 2025",
    title: "Second Terminal (Christmas) Examinations",
    category: "Exam",
    description: "Half-yearly examinations followed by winter holidays.",
    isImportant: true
  },
  {
    id: "cal-8",
    date: "January 15, 2026",
    month: "January 2026",
    title: "Golden Jubilee Mega Assembly",
    category: "Event",
    description: "Grand milestone celebration commemorating 50 years of educational service (1976–2026).",
    isImportant: true
  },
  {
    id: "cal-9",
    date: "February 2 – 12, 2026",
    month: "February 2026",
    title: "SSLC & Plus Two Model Examinations",
    category: "Exam",
    description: "Full rehearsal examination mirroring the final public board paper pattern and timeframes.",
    isImportant: true
  },
  {
    id: "cal-10",
    date: "March 2 – 26, 2026",
    month: "March 2026",
    title: "Public Board Examinations (SSLC & DHSE)",
    category: "Exam",
    description: "Final examinations conducted under the aegis of KBPE and DHSE Kerala.",
    isImportant: true
  },
  {
    id: "cal-11",
    date: "March 31, 2026",
    month: "March 2026",
    title: "Annual School Day & Summer Vacation Begins",
    category: "Academic",
    description: "Valedictory gathering, annual report presentation, and merit award distributions."
  }
];

// -------------------------------------------------------------
// 4. CURRICULUM & SYLLABUS DOWNLOADS
// -------------------------------------------------------------
export const SYLLABUS_DOCUMENTS: SyllabusDocument[] = [
  {
    id: "syl-1",
    className: "Class 10 (SSLC)",
    subject: "All Subjects Core Curriculum",
    academicYear: "2025–26",
    fileSize: "4.8 MB",
    fileType: "PDF",
    downloadUrl: "#download-sslc-curriculum"
  },
  {
    id: "syl-2",
    className: "Class 12 (Plus Two Science)",
    subject: "Physics, Chemistry, Maths & Biology",
    academicYear: "2025–26",
    fileSize: "5.2 MB",
    fileType: "PDF",
    downloadUrl: "#download-plus2-sci"
  },
  {
    id: "syl-3",
    className: "Class 12 (Plus Two Computer Science)",
    subject: "Physics, Chemistry, Maths & Python/CS",
    academicYear: "2025–26",
    fileSize: "4.6 MB",
    fileType: "PDF",
    downloadUrl: "#download-plus2-cs"
  },
  {
    id: "syl-4",
    className: "Class 12 (Plus Two Commerce)",
    subject: "Accountancy, Business Studies, Economics, CA",
    academicYear: "2025–26",
    fileSize: "4.1 MB",
    fileType: "PDF",
    downloadUrl: "#download-plus2-com"
  },
  {
    id: "syl-5",
    className: "Class 12 (Plus Two Humanities)",
    subject: "History, Politics, Sociology & Economics",
    academicYear: "2025–26",
    fileSize: "4.3 MB",
    fileType: "PDF",
    downloadUrl: "#download-plus2-hum"
  },
  {
    id: "syl-6",
    className: "Classes 8 & 9 (High School)",
    subject: "General Foundation Scheme (SCERT)",
    academicYear: "2025–26",
    fileSize: "3.9 MB",
    fileType: "PDF",
    downloadUrl: "#download-hs-curriculum"
  }
];

// -------------------------------------------------------------
// 5. SCHOLARSHIPS
// -------------------------------------------------------------
export const SCHOLARSHIPS_LIST: ScholarshipItem[] = [
  {
    id: "sch-1",
    title: "National Means-cum-Merit Scholarship (NMMS)",
    provider: "Central Government",
    targetGroup: "Class 8 students with family income under ₹3.5 Lakhs",
    benefitAmount: "₹12,000 per annum (Class 9 to 12)",
    eligibility: [
      "Secured minimum 55% marks in Class 7 annual exam",
      "Parental annual income does not exceed ₹3,50,000",
      "Regular enrolled student in Government/Aided schools"
    ],
    deadline: "September 30, 2025",
    applicationMode: "Online through National Scholarship Portal (NSP)",
    formDownloadUrl: "#download-nmms"
  },
  {
    id: "sch-2",
    title: "Post-Matric Scholarship for Minorities",
    provider: "Government of Kerala",
    targetGroup: "Higher Secondary (Classes 11 & 12) minority students",
    benefitAmount: "Maintenance allowance + Course fees (up to ₹10,000/yr)",
    eligibility: [
      "Minimum 50% marks in the preceding final exam",
      "Family annual income below ₹2,00,000",
      "Community certificate issued by Competent Authority"
    ],
    deadline: "October 31, 2025",
    applicationMode: "Through DCE Kerala Directorate Portal",
    formDownloadUrl: "#download-postmatric"
  },
  {
    id: "sch-3",
    title: "Vidyakiranam Educational Aid",
    provider: "Government of Kerala",
    targetGroup: "Children of differently-abled parents",
    benefitAmount: "₹3,500 – ₹7,000 per annum based on grade",
    eligibility: [
      "Either parent possessing 40% or more disability disability certificate",
      "BPL card holders receive preference",
      "Regular attendance certificate from Head of Institution"
    ],
    deadline: "November 15, 2025",
    applicationMode: "Through Suneethi Social Justice Portal",
    formDownloadUrl: "#download-vidyakiranam"
  },
  {
    id: "sch-4",
    title: "P.P.M.H.S.S. Golden Jubilee Alumni Merit Endowment",
    provider: "School & Alumni Endowment",
    targetGroup: "Meritorious toppers in High School & HSE with financial need",
    benefitAmount: "Full educational sponsorship & entrance coaching grant",
    eligibility: [
      "Secured A+ in all subjects in terminal evaluation",
      "Active participation in school clubs/sports/arts",
      "Recommendation of class tutor and PTA committee"
    ],
    deadline: "Rolling / July 31, 2025",
    applicationMode: "Direct application to Headmaster / Principal",
    formDownloadUrl: "#download-ppm-endowment"
  }
];

// -------------------------------------------------------------
// 6. ADMISSIONS DETAILS
// -------------------------------------------------------------
export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Prospectus & Online Registration",
    description: "Obtain school prospectus and register through the DHSE Single Window System (HSE) or the school admission portal for High School."
  },
  {
    step: "02",
    title: "Option Submission & Allotment",
    description: "Select P.P.M.H.S.S. Kottukkara (School Code: 18083) and choose preferred stream combinations (PCMB, PCMC, Commerce, or Humanities)."
  },
  {
    step: "03",
    title: "Document Verification",
    description: "Visit the school guidance desk with original certificates, transfer certificate (TC), mark sheets, and Aadhaar card."
  },
  {
    step: "04",
    title: "Fee Payment & Enrollment Confirmation",
    description: "Complete nominal state-regulated enrollment fee payment with automated digital receipt generation."
  },
  {
    step: "05",
    title: "Orientation & Induction",
    description: "Attend the campus induction with parents to meet class mentors, receive identity cards, and inspect facilities."
  }
];

export const REQUIRED_DOCUMENTS = [
  "Transfer Certificate (TC) from previous recognized institution",
  "SSLC / Class 10 Original Certificate and Marklist",
  "Conduct / Character Certificate from the Head of the previous institution",
  "Aadhaar Card (Original + 2 self-attested photocopies)",
  "Recent Passport Size Color Photographs (4 copies)",
  "Income and Community Certificate (for fee concession & reservation claims)",
  "Migration Certificate (for CBSE / ICSE / Other State Board candidates)"
];

export const FEE_STRUCTURE_ITEMS = [
  {
    category: "High School (Classes 8–10)",
    tuitionFee: "Zero (Free Tuition per Kerala Govt Aided Norms)",
    specialFee: "Nominal ₹120 – ₹250 / year (Games, Library, Lab)",
    concessions: "Full fee exemption for SC/ST/OEC and BPL scholars"
  },
  {
    category: "HSE Science & Computer Science",
    tuitionFee: "₹1,000 / year (State Prescribed Standard Fee)",
    specialFee: "₹850 / year (Lab fee, Library, PTA & Sports)",
    concessions: "State government scholarships and BPL waivers applicable"
  },
  {
    category: "HSE Commerce & Humanities",
    tuitionFee: "₹1,000 / year (State Prescribed Standard Fee)",
    specialFee: "₹650 / year (Library, IT Lab, PTA & Activities)",
    concessions: "State government scholarships and BPL waivers applicable"
  }
];

// -------------------------------------------------------------
// 7. RESOURCES & DOWNLOADS
// -------------------------------------------------------------
export const PREVIOUS_PAPERS: DownloadResource[] = [
  {
    id: "qp-1",
    title: "SSLC Board Examination Mathematics Question Paper",
    category: "Question Paper",
    classLevel: "Class 10 (SSLC)",
    year: "2025",
    datePublished: "March 2025",
    fileSize: "1.4 MB",
    fileType: "PDF",
    description: "Official Kerala State Board March 2025 Question Paper with Scheme of Valuation."
  },
  {
    id: "qp-2",
    title: "SSLC Board Examination Physics Question Paper",
    category: "Question Paper",
    classLevel: "Class 10 (SSLC)",
    year: "2025",
    datePublished: "March 2025",
    fileSize: "1.2 MB",
    fileType: "PDF",
    description: "Official Physics paper with bilingual English & Malayalam questions."
  },
  {
    id: "qp-3",
    title: "Plus Two Higher Secondary Physics Final Paper",
    category: "Question Paper",
    classLevel: "Class 12 (Plus Two)",
    year: "2025",
    datePublished: "March 2025",
    fileSize: "2.1 MB",
    fileType: "PDF",
    description: "DHSE Kerala March 2025 examination paper with answer keys."
  },
  {
    id: "qp-4",
    title: "Plus Two Computer Science Final Examination",
    category: "Question Paper",
    classLevel: "Class 12 (Plus Two)",
    year: "2025",
    datePublished: "March 2025",
    fileSize: "1.8 MB",
    fileType: "PDF",
    description: "Python and DBMS theory exam paper with model solution code."
  },
  {
    id: "qp-5",
    title: "Plus Two Accountancy & Financial Management",
    category: "Question Paper",
    classLevel: "Class 12 (Plus Two)",
    year: "2025",
    datePublished: "March 2025",
    fileSize: "1.6 MB",
    fileType: "PDF",
    description: "Complete balance sheet and journal entries practice exam."
  },
  {
    id: "qp-6",
    title: "SSLC Social Science Previous Model Papers Set",
    category: "Question Paper",
    classLevel: "Class 10 (SSLC)",
    year: "2024",
    datePublished: "February 2024",
    fileSize: "3.2 MB",
    fileType: "PDF",
    description: "Compilation of 3 model question papers with map reading guide."
  }
];

export const QUESTION_BANK_SETS: DownloadResource[] = [
  {
    id: "qb-1",
    title: "Orukkam 2026 – SSLC Comprehensive Focus Bank",
    category: "Question Paper",
    subCategory: "Question Bank",
    classLevel: "Class 10",
    year: "2026",
    datePublished: "January 2026",
    fileSize: "8.5 MB",
    fileType: "PDF",
    description: "SCERT Kerala official focus area question bank covering all 9 subjects with model solutions."
  },
  {
    id: "qb-2",
    title: "Plus Two Physics Chapter-wise Numerical Problem Bank",
    category: "Question Paper",
    subCategory: "Question Bank",
    classLevel: "Class 12",
    year: "2026",
    datePublished: "December 2025",
    fileSize: "4.3 MB",
    fileType: "PDF",
    description: "Over 250 solved problems in Electromagnetism, Optics, and Modern Physics."
  },
  {
    id: "qb-3",
    title: "Plus Two Chemistry Volumetric Analysis & Reaction Bank",
    category: "Question Paper",
    subCategory: "Question Bank",
    classLevel: "Class 12",
    year: "2026",
    datePublished: "December 2025",
    fileSize: "3.8 MB",
    fileType: "PDF",
    description: "Named organic reactions, conversion mechanisms, and laboratory calculation sheets."
  },
  {
    id: "qb-4",
    title: "High School Class 9 Mathematics Master Problem Set",
    category: "Question Paper",
    subCategory: "Question Bank",
    classLevel: "Class 9",
    year: "2025",
    datePublished: "November 2025",
    fileSize: "2.9 MB",
    fileType: "PDF",
    description: "Geometry proofs, coordinate geometry, and polynomials practice exercises."
  }
];

export const HOLIDAY_WORKSHEETS: DownloadResource[] = [
  {
    id: "hw-1",
    title: "Summer Vacation Creative Learning Capsule 2025",
    category: "Worksheet",
    classLevel: "Classes 8 & 9",
    datePublished: "April 2025",
    fileSize: "3.1 MB",
    fileType: "PDF",
    description: "Interdisciplinary holiday worksheets combining science experiments, book reviews, and maths puzzles."
  },
  {
    id: "hw-2",
    title: "Onam Holiday Science & Math Revision Booklet",
    category: "Worksheet",
    classLevel: "Class 10 (SSLC)",
    datePublished: "September 2025",
    fileSize: "2.4 MB",
    fileType: "PDF",
    description: "Targeted 10-day revision assignment covering first terminal examination portions."
  },
  {
    id: "hw-3",
    title: "Winter & Christmas Vacation HSE Problem Sets",
    category: "Worksheet",
    classLevel: "Class 11 (Plus One)",
    datePublished: "December 2025",
    fileSize: "2.8 MB",
    fileType: "PDF",
    description: "Stream-wise home assignments for Physics, Chemistry, Accountancy, and Economics."
  }
];

export const DOWNLOADABLE_FORMS: DownloadResource[] = [
  {
    id: "form-1",
    title: "Student Leave Application Form",
    category: "Form",
    datePublished: "Updated 2026",
    fileSize: "180 KB",
    fileType: "PDF",
    description: "Standard parent-signed absence notification form for sick leave and medical duty."
  },
  {
    id: "form-2",
    title: "Application for Transfer Certificate (TC) & Conduct Certificate",
    category: "Form",
    datePublished: "Updated 2026",
    fileSize: "240 KB",
    fileType: "PDF",
    description: "Official form for applying for TC and clearance of school dues."
  },
  {
    id: "form-3",
    title: "Bonafide Student Certificate Application",
    category: "Form",
    datePublished: "Updated 2026",
    fileSize: "190 KB",
    fileType: "PDF",
    description: "Required for passport verification, bus concessions, bank accounts, and entrance exams."
  },
  {
    id: "form-4",
    title: "Scholarship & Fee Concession Application (Form 1A)",
    category: "Form",
    datePublished: "Updated 2026",
    fileSize: "310 KB",
    fileType: "PDF",
    description: "Annual form for availing PTA merit endowments and minority scholarship endorsements."
  }
];

export const CIRCULARS_AND_GOS: DownloadResource[] = [
  {
    id: "cir-1",
    title: "DHSE Kerala Order: Higher Secondary Allotment Guidelines 2026–27",
    category: "Circular",
    datePublished: "November 2026",
    fileSize: "850 KB",
    fileType: "PDF",
    description: "Official directives regarding single window reservations, community quota, and sports grace marks."
  },
  {
    id: "cir-2",
    title: "Kerala Board Public Examination (KBPE) SSLC Schedule 2026",
    category: "Circular",
    datePublished: "October 2026",
    fileSize: "620 KB",
    fileType: "PDF",
    description: "Detailed subject-wise timetable and examination center directives from Pareeksha Bhavan."
  },
  {
    id: "cir-3",
    title: "P.P.M.H.S.S. Circular: Golden Jubilee Campus Expansion Protocol",
    category: "Circular",
    datePublished: "September 2026",
    fileSize: "410 KB",
    fileType: "PDF",
    description: "Management advisory regarding new science wing construction and traffic regulations."
  }
];

// -------------------------------------------------------------
// 8. CO-CURRICULARS, CLUBS & SPORTS
// -------------------------------------------------------------
export const SCHOOL_CLUBS: ClubItem[] = [
  {
    id: "club-1",
    name: "National Service Scheme (NSS Unit #142)",
    coordinator: "Sri. P.V. Unnikrishnan (HSST)",
    membersCount: "100 Active Volunteers",
    description: "Instilling social consciousness through village adoption, blood donation camps, and palliative care support.",
    activities: ["Annual 7-day residential camp", "Blood donor registry", "Campus plastic-free initiative", "Elderly care outreach"],
    badgeColor: "emerald",
    iconName: "HeartHandshake",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "club-2",
    name: "Student Police Cadet (SPC)",
    coordinator: "Sri. K. Ramesh (CPO)",
    membersCount: "88 Cadets",
    description: "A joint initiative with Kerala Police cultivating civic discipline, road safety ethics, and disaster response.",
    activities: ["Weekly parade & physical drills", "Traffic awareness campaigns", "Police station study visits", "Self-defense training"],
    badgeColor: "blue",
    iconName: "ShieldCheck",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "club-3",
    name: "Science & Innovation Club (C.V. Raman Wing)",
    coordinator: "Dr. T.K. Sajitha",
    membersCount: "120 Enthusiasts",
    description: "Encouraging experimental research, robotics models, and participation in the National Children's Science Congress.",
    activities: ["District Science Fair mentorship", "Astronomy sky-watching nights", "Chemistry lab demonstrations", "Eco-friendly science kits"],
    badgeColor: "teal",
    iconName: "FlaskConical",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "club-4",
    name: "Literary & Cultural Circle (Bhasha Vedi)",
    coordinator: "Smt. Deepa Menon & Janab Abdul Gafoor",
    membersCount: "140 Writers & Debaters",
    description: "Fostering eloquence in Malayalam, English, Arabic, and Urdu through debate, creative writing, and poetry recitals.",
    activities: ["Annual manuscript magazine 'Thoolika'", "Inter-school debates", "Poetry recitation contests", "Author talk series"],
    badgeColor: "amber",
    iconName: "BookOpen",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "club-5",
    name: "Eco & Biodiversity Club (Haritha Sena)",
    coordinator: "Smt. R. Jayasree",
    membersCount: "95 Green Champions",
    description: "Caring for the 4.5-acre green campus, maintaining the medicinal herb garden, and rainwater harvesting ponds.",
    activities: ["Medicinal plant biodiversity audit", "Tree planting drives", "Composting bio-waste", "Bird watching walks"],
    badgeColor: "emerald",
    iconName: "Sprout",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "club-6",
    name: "Souhrida & Career Guidance Club",
    coordinator: "Sri. Mohammed Shafi K.",
    membersCount: "All HSE Students",
    description: "Providing adolescent psychological counseling, peer mentoring, and expert guidance for NEET, JEE, KEAM, and CUET.",
    activities: ["Personality development workshops", "Entrance exam orientation", "Adolescent healthcare sessions", "University course guidance"],
    badgeColor: "violet",
    iconName: "Sparkles",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
  }
];

export const SPORTS_DISCIPLINES = [
  {
    name: "Football",
    coach: "Sri. K. Ramesh (NIS)",
    facilities: "Full-size outdoor ground, floodlights, turf practice nets",
    achievements: "Champions in Kondotty Sub-District Inter-School Football Cup (2024, 2025)",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Track & Field (Athletics)",
    coach: "Smt. M. Bindu",
    facilities: "400m 6-lane athletic track, high jump mats, shot put & discus ring",
    achievements: "Over 8 individual gold medals in Malappuram Revenue District Athletics Meet",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Badminton & Volleyball",
    coach: "Sri. T. Sunil",
    facilities: "Concrete volleyball court, twin indoor badminton courts with LED illumination",
    achievements: "Runners-up in District Sub-Junior Volleyball Championship",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80"
  }
];

// -------------------------------------------------------------
// 9. ACHIEVEMENTS & TOPPERS
// -------------------------------------------------------------
export const ACADEMIC_TOPPERS: AcademicTopper[] = [
  {
    name: "Fathima Hiba K.",
    year: "2025",
    stream: "Higher Secondary Science (PCMB)",
    achievement: "State Level Top Rank • Full A+ (1200/1200)",
    score: "100% (Full A+)",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    aspiration: "Pursuing MBBS at Government Medical College, Kozhikode"
  },
  {
    name: "Mohammed Nabeel C.P.",
    year: "2025",
    stream: "Higher Secondary Computer Science (PCMC)",
    achievement: "KEAM Rank Holder • Full A+",
    score: "99.4% (Full A+)",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    aspiration: "B.Tech Computer Science at NIT Calicut"
  },
  {
    name: "Aysha Raniya",
    year: "2025",
    stream: "Higher Secondary Commerce",
    achievement: "District Highest Marks in Accountancy • Full A+",
    score: "99.2% (Full A+)",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    aspiration: "Chartered Accountancy (CA Foundation All India Rank)"
  },
  {
    name: "Rinshad Ali V.",
    year: "2025",
    stream: "SSLC Board Examination",
    achievement: "School Topper • Full A+ in All 10 Subjects",
    score: "Full A+",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    aspiration: "Aspiring Civil Servant (UPSC Foundation)"
  }
];

// -------------------------------------------------------------
// 10. ALUMNI PROFILES & TESTIMONIALS
// -------------------------------------------------------------
export const NOTABLE_ALUMNI: AlumniProfile[] = [
  {
    name: "Dr. K.P. Jamsheer",
    batch: "Class of 2002 (Science)",
    stream: "Higher Secondary Science",
    currentRole: "Senior Consultant Cardiologist",
    organization: "Aster MIMS Hospital, Calicut",
    location: "Kozhikode, India",
    testimonial: "The discipline, scientific curiosity, and moral grounding I received at P.P.M.H.S.S. Kottukkara laid the bedrock of my medical career. The teachers were not just educators; they were life mentors.",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Smt. Shamna Basheer",
    batch: "Class of 2008 (Computer Science)",
    stream: "Higher Secondary CS",
    currentRole: "Principal Software Architect",
    organization: "Microsoft Cloud Infrastructure",
    location: "Bengaluru, India",
    testimonial: "Writing my very first line of code in PPMHSS computer laboratory sparked a passion that took me to global technology leadership. I owe immense gratitude to this institution.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Adv. T. Mohammed Faizal",
    batch: "Class of 2005 (Commerce)",
    stream: "Higher Secondary Commerce",
    currentRole: "Senior Standing Counsel",
    organization: "High Court of Kerala",
    location: "Ernakulam, India",
    testimonial: "PPMHSS fostered in me constitutional respect, eloquence, and a deep commitment to justice. As we celebrate 50 golden years, I feel proud to be an alumnus of Kottukkara.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Sri. Suhail P.K.",
    batch: "Class of 2012 (Humanities)",
    stream: "Higher Secondary Humanities",
    currentRole: "Civil Services Officer (Indian Revenue Service - IRS)",
    organization: "Government of India",
    location: "New Delhi, India",
    testimonial: "The teachers at Kottukkara taught us to dream beyond our immediate horizons. The liberal arts education gave me the perspective and perseverance needed for civil services.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  }
];

