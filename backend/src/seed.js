require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const {
  AdminUser,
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
  PageContent,
} = require("./models");

const SEED_DATA = {
  news: [
    {
      title: "P.P.M.H.S.S. Golden Jubilee (1976–2026) Celebrations Unveiled",
      date: "November 2026",
      category: "Golden Jubilee",
      summary:
        "School Management and Alumni Association announce a schedule of academic seminars, cultural programs, and facility upgrades commemorating 50 years.",
      content:
        "The Nediyiruppu Muslim Educational Association officially inaugurated the Golden Jubilee countdown for P.P.M.H.S.S. Kottukkara. A special commemorative academic building and global alumni reunion will mark this milestone year.",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      isUrgent: true,
    },
    {
      title: "100% Full A+ Achievers Honored at Academic Merit Day",
      date: "October 2026",
      category: "Academics",
      summary:
        "Over 240 SSLC and Higher Secondary students secured full A+ grades, continuing the institution's legacy of academic brilliance in Malappuram.",
      content:
        "In a grand ceremony attended by district educational officers and community leaders, meritorious scholars across High School and HSE Science, CS, Commerce, and Humanities were awarded gold medals.",
      image:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Sub-District School Kalolsavam Champions",
      date: "September 2026",
      category: "Arts",
      summary:
        "Our talented cultural teams clinched the overall championship trophy in Oppana, Mappilappattu, Arabic recitation, and literary competitions.",
      content:
        "Demonstrating exceptional grace and discipline, the student cultural troupe represented Kottukkara at the revenue district level across multiple categories.",
      image:
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Higher Secondary Admission Guidance Desk Open",
      date: "May 2026",
      category: "Notice",
      summary:
        "Free career counseling and Single Window application help desk established on campus for Plus One aspirants across all four streams.",
      content:
        "Students and parents seeking guidance for Science (PCMB/PCMC), Commerce, and Humanities combinations can visit the dedicated Help Desk between 9:30 AM and 3:30 PM.",
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
      isUrgent: true,
    },
  ],

  awards: [
    {
      title: "Best Higher Secondary School Trophy",
      year: "2025",
      awardedBy: "Dept. of General Education, Kerala",
      category: "Academic",
      description:
        "Recognized for top board pass percentages across Science, Commerce, and Humanities streams in Kondotty Sub-District.",
      image:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "State Green Campus Clean School Award",
      year: "2024",
      awardedBy: "Haritha Keralam & Pollution Control Board",
      category: "Environment",
      description:
        "Honored for plastic-free campus protocols, solar energy adoption, and 1,000+ native trees across 4.5 acres.",
      image:
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Outstanding Student Police Cadet (SPC) Unit",
      year: "2025",
      awardedBy: "District Police Chief, Malappuram",
      category: "Civic & Youth",
      description:
        "Awarded for exemplary community service, traffic awareness drives, and disciplined ceremonial parades.",
      image:
        "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Revenue District Kalolsavam Champions",
      year: "2025",
      awardedBy: "Malappuram District School Kalolsavam",
      category: "Arts & Sports",
      description:
        "First-place overall trophy for Oppana, Mappilappattu, Arabic recitation, and literary competitions.",
      image:
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "100% SSLC Excellence Citation",
      year: "2025",
      awardedBy: "Kerala Board of Public Examinations",
      category: "Academic",
      description:
        "Consecutive 100% pass record with record Full A+ achievers across Malayalam and English medium divisions.",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "State Science Congress Best Innovation",
      year: "2024",
      awardedBy: "SCERT Kerala Sasthrolsavam",
      category: "Academic",
      description:
        "Selected at the state-level science fair for student-built renewable energy and water purification models.",
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Best NSS Social Service Contingent",
      year: "2024",
      awardedBy: "Directorate of Higher Secondary Education",
      category: "Civic & Youth",
      description:
        "Commended for blood donation camps, palliative care outreach, and neighborhood literacy initiatives.",
      image:
        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Sub-District Athletics Overall Trophy",
      year: "2025",
      awardedBy: "Kondotty Sub-District Sports Council",
      category: "Arts & Sports",
      description:
        "Champions across track & field, football, and volleyball divisions at the annual inter-school athletic meet.",
      image:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
    },
  ],

  gallery: [
    {
      title: "P.P.M.H.S.S. Campus Central Academic Quadrangle",
      category: "Campus",
      image:
        "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "landscape",
      description:
        "Main campus structure welcoming thousands of students daily since 1976.",
      date: "2026",
    },
    {
      title: "Chemistry & Molecular Science Laboratory",
      category: "Academics",
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "portrait",
      description:
        "Higher secondary science students conducting volumetric analysis experiments.",
      date: "2026",
    },
    {
      title: "Computer Science & Programming Lab",
      category: "Academics",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "landscape",
      description:
        "Modern workstations supporting Python, C++, and web development practicals.",
      date: "2026",
    },
    {
      title: "Annual Sports Meet Athletics Competition",
      category: "Sports",
      image:
        "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "landscape",
      description:
        "Student athletes competing in the annual track and field championship.",
      date: "2026",
    },
    {
      title: "Sub-District School Kalolsavam Performance",
      category: "Arts & Culture",
      image:
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "square",
      description:
        "Traditional Kerala cultural performances celebrating artistry and heritage.",
      date: "2026",
    },
    {
      title: "Golden Jubilee Commemorative Assembly (1976–2026)",
      category: "Events & Celebrations",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "landscape",
      description:
        "Community elders, alumni, and scholars gathering to mark 50 years of light.",
      date: "2026",
    },
    {
      title: "Digital Smart Classroom Interactive Session",
      category: "Academics",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "portrait",
      description:
        "Interactive multimedia modules enhancing conceptual understanding.",
      date: "2026",
    },
    {
      title: "Central Library & Research Reference Hall",
      category: "Campus",
      image:
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "square",
      description:
        "Quiet study sanctuary housing over 15,000 books and research volumes.",
      date: "2026",
    },
    {
      title: "District Inter-School Football Match",
      category: "Sports",
      image:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "landscape",
      description:
        "P.P.M.H.S.S. football squad competing on home grounds.",
      date: "2026",
    },
    {
      title: "Student Police Cadet (SPC) Ceremonial Guard",
      category: "Events & Celebrations",
      image:
        "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "landscape",
      description:
        "Cadet squad standing in ceremonial formation during the annual campus parade.",
      date: "2026",
    },
    {
      title: "Annual Calligraphy & Fine Arts Exhibition",
      category: "Arts & Culture",
      image:
        "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "landscape",
      description:
        "Arabic calligraphy and artistic works crafted by student creators.",
      date: "2026",
    },
    {
      title: "National Service Scheme (NSS) Campus Green Drive",
      category: "Campus",
      image:
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
      aspectRatio: "portrait",
      description:
        "NSS student volunteers planting saplings across the Kottukkara campus boundary.",
      date: "2026",
    },
  ],

  streams: [
    {
      slug: "science",
      name: "Science (PCMB)",
      code: "HSE-SCI-01",
      level: "Higher Secondary",
      subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "English", "Language"],
      careerProspects: ["Medicine & Healthcare", "Engineering & Tech", "Biotechnology & Research"],
      description:
        "Pre-university science with modern laboratories and integrated NEET/JEE coaching.",
      intakeCapacity: "4 Batches • 240 Seats",
      features: [
        "Dedicated Research & Chemistry Labs",
        "NEET & JEE Foundation Sessions",
        "Science Congress Mentorship",
      ],
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      badgeColor: "navy",
    },
    {
      slug: "computer-science",
      name: "Computer Science (PCMC)",
      code: "HSE-CS-02",
      level: "Higher Secondary",
      subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science", "English", "Language"],
      careerProspects: ["Software Engineering & AI", "Data Science & Cloud", "Robotics & Electronics"],
      description:
        "Mathematics, physical sciences, and modern computing with Python and C++ programming.",
      intakeCapacity: "2 Batches • 120 Seats",
      features: [
        "100+ Networked Modern Terminals",
        "Python & Algorithm Laboratories",
        "Coding Club & Hackathons",
      ],
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      badgeColor: "navy",
    },
    {
      slug: "commerce",
      name: "Commerce with Computer Application",
      code: "HSE-COM-03",
      level: "Higher Secondary",
      subjects: [
        "Accountancy",
        "Business Studies",
        "Economics",
        "Computer Application",
        "English",
        "Language",
      ],
      careerProspects: [
        "Chartered Accountancy (CA, CMA)",
        "Banking & Finance",
        "Corporate Management (BBA/MBA)",
      ],
      description:
        "Business studies, accountancy, computerized systems, and CA Foundation orientation.",
      intakeCapacity: "3 Batches • 180 Seats",
      features: [
        "Tally & GST Accounting Suite",
        "Commerce Seminars & Market Simulation",
        "CA Foundation Orientation",
      ],
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      badgeColor: "gold",
    },
    {
      slug: "humanities-sociology",
      name: "Humanities & Sociology",
      code: "HSE-HUM-04",
      level: "Higher Secondary",
      subjects: ["History", "Economics", "Political Science", "Sociology", "English", "Language"],
      careerProspects: [
        "Civil Services (UPSC / Kerala PSC)",
        "Law & Legal Studies (CLAT)",
        "Public Policy & Media",
      ],
      description:
        "Liberal arts covering history, political science, sociology, and civil services foundation.",
      intakeCapacity: "3 Batches • 180 Seats",
      features: [
        "Model Parliament & Debate Forums",
        "Civil Service Foundation Guidance",
        "Field Socio-Economic Research",
      ],
      image:
        "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
      badgeColor: "slate",
    },
    {
      slug: "high-school",
      name: "High School Section (Classes 8–10)",
      code: "HS-KBPE",
      level: "High School",
      subjects: [
        "Malayalam / Arabic / Urdu",
        "English",
        "Hindi",
        "Social Science",
        "General Science",
        "Mathematics",
        "IT",
      ],
      careerProspects: [
        "Pre-Higher Secondary Foundation",
        "NTSE & NMMS Scholarships",
        "State Kalolsavam",
      ],
      description:
        "Kerala State Syllabus (KBPE) with strong conceptual grounding, moral character, and smart IT labs.",
      intakeCapacity: "40+ Divisions",
      features: [
        "Smart classroom multimedia modules",
        "Experiential laboratory learning",
        "Continuous formative mentorship",
      ],
      image:
        "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
      badgeColor: "navy",
    },
  ],

  leadership: [
    {
      slug: "manager",
      role: "School Manager",
      name: "Sayyid Munavvar Ali Shihab Thangal",
      title: "Preserving a 50-Year Legacy of Service",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      designationNote: "President, Nediyiruppu Muslim Educational Association",
      shortQuote:
        "True education is not merely the acquisition of facts, but the cultivation of moral conscience, humility, and dedication to society.",
      fullMessage: [
        "Welcome to P.P.M.H.S.S. Kottukkara as we mark 50 golden years of educational service to the community.",
      ],
    },
    {
      slug: "secretary",
      role: "General Secretary",
      name: "K. Mohammed Kutty Haji",
      title: "Empowering Every Student Across All Strata",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      designationNote: "General Secretary, Nediyiruppu Muslim Educational Association",
      shortQuote:
        "Our mission has always been simple: ensuring that financial constraints never hinder a deserving child from reaching their highest potential.",
      fullMessage: [
        "For five decades, P.P.M.H.S.S. Kottukkara has stood as a beacon of affordable, high-caliber, and inclusive education.",
      ],
    },
    {
      slug: "principal",
      role: "Principal (HSE)",
      name: "Janab P. Abdul Latheef",
      title: "Cultivating Academic Excellence & Discipline",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
      designationNote: "Higher Secondary Wing, P.P.M.H.S.S. Kottukkara",
      shortQuote:
        "Academic brilliance blossoms when students are inspired to think critically, experiment boldly, and uphold unwavering ethical character.",
      fullMessage: [
        "Our Higher Secondary wing (School Code: 18083) offers specialized pathways across Science, Computer Science, Commerce, and Humanities.",
      ],
    },
    {
      slug: "headmaster",
      role: "Headmaster (HS)",
      name: "Sri. T.P. Rajesh Kumar",
      title: "Foundations of Curiosity, Ethics & Care",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
      designationNote: "High School Section, P.P.M.H.S.S. Kottukkara",
      shortQuote:
        "The secondary school years form the bedrock of an individual's character, inquisitiveness, and lifelong love for discovery.",
      fullMessage: [
        "In the High School section of P.P.M.H.S.S. Kottukkara, our goal is to ignite curious minds and shape compassionate citizens.",
      ],
    },
  ],

  faculty: [
    {
      wing: "High School",
      name: "Sri. T.P. Rajesh Kumar",
      designation: "Headmaster",
      department: "Administration & Science",
      qualification: "M.Sc. Physics, B.Ed., State Awardee",
      experienceYears: 24,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80",
    },
    {
      wing: "High School",
      name: "Smt. Fathima Suhara K.",
      designation: "Senior HSA (Mathematics)",
      department: "Mathematics",
      qualification: "M.Sc. Mathematics, B.Ed.",
      experienceYears: 18,
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    },
    {
      wing: "High School",
      name: "Sri. Muhammed Ashraf P.",
      designation: "HSA (Physical Science)",
      department: "Science & IT",
      qualification: "M.Sc. Chemistry, B.Ed., SET",
      experienceYears: 15,
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
    },
    {
      wing: "High School",
      name: "Smt. Bindu Krishnan",
      designation: "HSA (English)",
      department: "Languages & Literature",
      qualification: "M.A. English, B.Ed.",
      experienceYears: 16,
      image:
        "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=500&q=80",
    },
    {
      wing: "Higher Secondary",
      name: "Janab P. Abdul Latheef",
      designation: "Principal & HSST Physics",
      department: "Physics",
      qualification: "M.Sc. Physics, M.Ed., NET",
      experienceYears: 25,
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
    },
    {
      wing: "Higher Secondary",
      name: "Dr. Najeeb Rahman M.",
      designation: "HSST (Senior) Chemistry",
      department: "Chemistry",
      qualification: "Ph.D. Organic Chemistry, SET, NET",
      experienceYears: 19,
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    },
    {
      wing: "Higher Secondary",
      name: "Smt. Razeena Begum",
      designation: "HSST Computer Science",
      department: "Computer Science",
      qualification: "MCA, M.Tech, SET",
      experienceYears: 14,
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    },
    {
      wing: "Higher Secondary",
      name: "Sri. Shihabudheen K.",
      designation: "HSST Commerce",
      department: "Commerce & Accountancy",
      qualification: "M.Com, MBA, NET, SET",
      experienceYears: 17,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    },
  ],

  facilities: [
    {
      title: "71+ Digital Smart Classrooms",
      category: "Academic Infrastructure",
      description:
        "Equipped with interactive digital panels, high-speed connectivity, and multimedia presentation tools.",
      features: [
        "Interactive Touch Panels",
        "Ergonomic Student Seating",
        "Audio-Visual Teaching Aids",
      ],
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Modern Science Laboratories",
      category: "Research & Experimentation",
      description:
        "Fully equipped Physics, Chemistry, and Biology laboratories with individual student experimental stations.",
      features: [
        "Individual Workstations & Burners",
        "Digital Microscopes & Equipment",
        "Experienced Lab Demonstrators",
      ],
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Advanced Computer Lab",
      category: "Digital Technology",
      description:
        "Over 100 networked workstations running Linux and Windows with dedicated Python and C++ environments.",
      features: [
        "100+ Networked Workstations",
        "High-Speed Optical Fiber Internet",
        "Programming & Web Design Lab",
      ],
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Central Library & Reading Hall",
      category: "Intellectual Resources",
      description:
        "Housing 15,000+ volumes, classical and regional literature, periodicals, and quiet reading spaces.",
      features: [
        "15,000+ Books & Reference Volumes",
        "Quiet Study & Reference Tables",
        "Periodicals & Educational Journals",
      ],
      image:
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Athletic Arena & Multi-Sport Grounds",
      category: "Sports & Physical Education",
      description:
        "Spacious outdoor grounds for Football, Cricket, Badminton, Volleyball, and Track & Field events.",
      features: [
        "Full-Size Football & Cricket Pitch",
        "Volleyball & Badminton Courts",
        "Regular District Sports Training",
      ],
      image:
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Youth Wings: NCC, NSS & SPC",
      category: "Leadership & Civic Discipline",
      description:
        "Active student contingents in NCC, NSS, and SPC building leadership, discipline, and community service.",
      features: [
        "Ceremonial Parade Contingents",
        "Community Social Service Drives",
        "Disaster Preparedness Training",
      ],
      image:
        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
    },
  ],

  milestones: [
    {
      year: "1976",
      tag: "FOUNDATION",
      title: "Founding of PPM High School",
      description: "Established under the Nediyiruppu Muslim Educational Association with 3 class divisions and 112 students.",
    },
    {
      year: "1988",
      tag: "INFRASTRUCTURE",
      title: "Campus Expansion & First Science Labs",
      description: "Expanded to 4.5 acres with dedicated physics, chemistry, and biology laboratory blocks.",
    },
    {
      year: "2000",
      tag: "MILESTONE",
      title: "Upgrade to Higher Secondary School",
      description: "Upgraded to Higher Secondary status (DHSE Code: 18083), commencing Science and Commerce streams.",
    },
    {
      year: "2010",
      tag: "ACADEMICS",
      title: "Humanities Stream & ICT Modernization",
      description: "Introduced Humanities and high-speed computer labs in collaboration with KITE Kerala.",
    },
    {
      year: "2020",
      tag: "DIGITALIZATION",
      title: "Hi-Tech Digital Classrooms Across Wings",
      description: "Transformed all classrooms into multimedia-enabled smart classrooms with broadband connectivity.",
    },
    {
      year: "2026",
      tag: "GOLDEN JUBILEE",
      title: "Golden Jubilee & Vision 2030",
      description: "Celebrating 50 golden years with 4,500+ scholars and worldwide alumni endowment programs.",
    },
  ],

  pta: [
    { role: "PTA President", name: "Janab Abdul Kareem M.", designation: "Parent Representative & Social Worker", category: "Executive" },
    { role: "PTA Vice President", name: "Smt. Fathima Beevi P.", designation: "Parent Representative", category: "Executive" },
    { role: "PTA Secretary", name: "Janab P. Abdul Latheef", designation: "Principal (Ex-Officio)", category: "Teacher Representative" },
    { role: "Joint Secretary", name: "Sri. T.P. Rajesh Kumar", designation: "Headmaster (Ex-Officio)", category: "Teacher Representative" },
    { role: "Executive Member", name: "Sri. K.P. Ashraf", designation: "Parent Representative (HSE Wing)", category: "Parent Representative" },
    { role: "Executive Member", name: "Smt. Razeena Begum", designation: "HSST Computer Science", category: "Teacher Representative" },
  ],

  calendar: [
    { date: "June 2, 2025", month: "June 2025", title: "School Reopening Day (Praveshanotsavam)", category: "Academic", description: "Grand welcoming celebration for Standards 8 to 12 scholars.", isImportant: true },
    { date: "June 16, 2025", month: "June 2025", title: "Commencement of Plus One Classes", category: "Academic", description: "Orientation ceremony for newly admitted Standard 11 (HSE) students.", isImportant: false },
    { date: "August 15, 2025", month: "August 2025", title: "Independence Day & NCC/SPC Parade", category: "Event", description: "Flag hoisting by School Manager and ceremonial cadet parade.", isImportant: true },
    { date: "August 28 – Sept 7, 2025", month: "August 2025", title: "First Terminal (Onam) Examinations", category: "Exam", description: "State-wide common evaluation for Standards 8 to 12.", isImportant: true },
    { date: "October 10 – 12, 2025", month: "October 2025", title: "School Kalolsavam (Cultural Festival)", category: "Event", description: "3-day inter-house competition in Oppana, Mappilappattu, drama, and arts.", isImportant: false },
    { date: "December 15 – 23, 2025", month: "December 2025", title: "Second Terminal (Christmas) Examinations", category: "Exam", description: "Mid-year board preparation assessments across all classes.", isImportant: true },
  ],

  syllabus: [
    { className: "Class 8 (High School)", subject: "Mathematics, Science & IT", academicYear: "2025–2026", fileSize: "1.4 MB", fileType: "PDF", downloadUrl: "#" },
    { className: "Class 9 (High School)", subject: "Physics, Chemistry, Biology & Maths", academicYear: "2025–2026", fileSize: "1.8 MB", fileType: "PDF", downloadUrl: "#" },
    { className: "Class 10 (SSLC)", subject: "Complete KBPE SSLC Syllabus", academicYear: "2025–2026", fileSize: "2.4 MB", fileType: "PDF", downloadUrl: "#" },
    { className: "Class 11 & 12 (Science)", subject: "DHSE Physics, Chemistry, Maths & Biology", academicYear: "2025–2026", fileSize: "3.1 MB", fileType: "PDF", downloadUrl: "#" },
    { className: "Class 11 & 12 (CS & Commerce)", subject: "Computer Science, Accountancy & Economics", academicYear: "2025–2026", fileSize: "2.7 MB", fileType: "PDF", downloadUrl: "#" },
  ],

  scholarships: [
    {
      title: "National Means-cum-Merit Scholarship (NMMS)",
      provider: "Central Government",
      targetGroup: "Class 8 students with family income under ₹3.5 Lakhs",
      benefitAmount: "₹12,000 per annum (Class 9 to 12)",
      eligibility: ["Minimum 55% marks in Class 7", "Parental income below ₹3,50,000"],
      deadline: "September 30, 2025",
      applicationMode: "Online through National Scholarship Portal (NSP)",
    },
    {
      title: "Post-Matric Scholarship for Minorities",
      provider: "Government of Kerala",
      targetGroup: "Higher Secondary (Classes 11 & 12) minority students",
      benefitAmount: "Up to ₹10,000 per annum",
      eligibility: ["Minimum 50% marks in previous exam", "Family income below ₹2,00,000"],
      deadline: "October 31, 2025",
      applicationMode: "Through DCE Kerala Directorate Portal",
    },
    {
      title: "Vidyakiranam Educational Aid",
      provider: "Government of Kerala",
      targetGroup: "Children of differently-abled parents",
      benefitAmount: "₹3,500 – ₹7,000 per annum",
      eligibility: ["Parent possessing 40%+ disability certificate", "Regular attendance"],
      deadline: "November 15, 2025",
      applicationMode: "School Welfare Nodal Desk",
    },
    {
      title: "P.P.M.H.S.S. Golden Jubilee Alumni Merit Endowment",
      provider: "School & Alumni Endowment",
      targetGroup: "Toppers and economically deserving scholars (Classes 8–12)",
      benefitAmount: "Full Tuition & Exam Fee Waiver + Book Grant",
      eligibility: ["Full A+ or Top 5% academic standing", "Faculty committee recommendation"],
      deadline: "July 15, 2025",
      applicationMode: "Direct Application to Principal / Headmaster Office",
    },
  ],

  resources: [
    { title: "SSLC Model Exam Question Paper Bundle (All Subjects)", category: "Question Paper", classLevel: "Class 10 (SSLC)", year: "2025", datePublished: "Feb 2026", fileSize: "4.2 MB", fileType: "PDF", description: "Complete solved previous year SSLC model examination papers." },
    { title: "Plus Two Science (PCMB) Previous Board Papers", category: "Question Paper", classLevel: "Class 12 (HSE)", year: "2025", datePublished: "Jan 2026", fileSize: "5.8 MB", fileType: "PDF", description: "DHSE Kerala March 2024 & 2025 Physics, Chemistry, Maths & Biology papers." },
    { title: "Class 10 Mathematics Chapter-wise Question Bank", category: "Question Paper", classLevel: "Class 10", year: "2026", datePublished: "Jan 2026", fileSize: "2.1 MB", fileType: "PDF", description: "High-yield practice problems prepared by senior HS mathematics mentors." },
    { title: "Summer Vacation Science & Language Worksheets", category: "Worksheet", classLevel: "Classes 8–10", year: "2026", datePublished: "Apr 2026", fileSize: "1.9 MB", fileType: "PDF", description: "Interactive holiday practice sheets for High School students." },
    { title: "Single Window Plus One Admission Application Form", category: "Form", classLevel: "Class 11", year: "2026", datePublished: "May 2026", fileSize: "850 KB", fileType: "PDF", description: "Printable admission form & checklist for Higher Secondary allotment." },
    { title: "Second Terminal Exam Timetable 2025–26", category: "Exam Time Table", classLevel: "Classes 8–12", year: "2025", datePublished: "Nov 2025", fileSize: "620 KB", fileType: "PDF", description: "Official schedule for Christmas terminal examinations." },
  ],

  clubs: [
    { name: "National Cadet Corps (NCC)", coordinator: "ANO Lt. Mohammed Rafi", membersCount: "100+ Cadets", description: "Instills military discipline, leadership, adventure training, and national service.", activities: ["Republic Day Ceremonial Parade", "Annual Combined Training Camps"] },
    { name: "National Service Scheme (NSS)", coordinator: "Smt. Fathima Suhara", membersCount: "120+ Volunteers", description: "Dedicated to community service, environmental afforestation, and health camps.", activities: ["Campus Green Drive", "Blood Donation & Palliative Outreach"] },
    { name: "Student Police Cadet (SPC)", coordinator: "Sri. Muhammed Ashraf P.", membersCount: "88 Cadets", description: "Fosters civic responsibility, traffic awareness, law literacy, and community policing.", activities: ["Traffic Safety Drives", "Anti-Drug Awareness Campaigns"] },
    { name: "Science & Innovation Club", coordinator: "Dr. Najeeb Rahman M.", membersCount: "180+ Members", description: "Prepares students for Sasthrolsavam, Children's Science Congress, and STEM fairs.", activities: ["Working Model Exhibitions", "Skywatch & Astronomy Nights"] },
    { name: "IT & Coding Society", coordinator: "Smt. Razeena Begum", membersCount: "150+ Members", description: "Fosters programming fluency in Python, C++, web design, and robotics.", activities: ["Little Kites IT Camps", "Inter-School Coding Hackathons"] },
  ],

  toppers: [
    { name: "Fathima Hiba K.", year: "2025", stream: "Higher Secondary Science (PCMB)", achievement: "State Level Top Rank • Full A+ (1200/1200)", score: "100% (Full A+)", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80", aspiration: "Pursuing MBBS at Government Medical College, Kozhikode" },
    { name: "Mohammed Nabeel C.P.", year: "2025", stream: "Higher Secondary Computer Science (PCMC)", achievement: "KEAM Rank Holder • Full A+", score: "99.4% (Full A+)", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80", aspiration: "B.Tech Computer Science at NIT Calicut" },
    { name: "Aysha Raniya", year: "2025", stream: "Higher Secondary Commerce", achievement: "District Highest Marks in Accountancy • Full A+", score: "99.2% (Full A+)", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80", aspiration: "Chartered Accountancy (CA Foundation All India Rank)" },
    { name: "Rinshad Ali V.", year: "2025", stream: "SSLC Board Examination", achievement: "School Topper • Full A+ in All 10 Subjects", score: "Full A+", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80", aspiration: "Aspiring Civil Servant (UPSC Foundation)" },
  ],

  alumni: [
    { name: "Dr. K.P. Jamsheer", batch: "Class of 2002 (Science)", stream: "Higher Secondary Science", currentRole: "Senior Consultant Cardiologist", organization: "Aster MIMS Hospital, Calicut", location: "Kozhikode, India", testimonial: "The discipline, scientific curiosity, and moral grounding I received at P.P.M.H.S.S. Kottukkara laid the bedrock of my medical career.", image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80" },
    { name: "Smt. Shamna Basheer", batch: "Class of 2008 (Computer Science)", stream: "Higher Secondary CS", currentRole: "Principal Software Architect", organization: "Microsoft Cloud Infrastructure", location: "Bengaluru, India", testimonial: "Writing my very first line of code in PPMHSS computer laboratory sparked a passion that took me to global technology leadership.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    { name: "Adv. T. Mohammed Faizal", batch: "Class of 2005 (Commerce)", stream: "Higher Secondary Commerce", currentRole: "Senior Standing Counsel", organization: "High Court of Kerala", location: "Ernakulam, India", testimonial: "PPMHSS fostered in me constitutional respect, eloquence, and a deep commitment to justice.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    { name: "Sri. Suhail P.K.", batch: "Class of 2012 (Humanities)", stream: "Higher Secondary Humanities", currentRole: "Civil Services Officer (IRS)", organization: "Government of India", location: "New Delhi, India", testimonial: "The teachers at Kottukkara taught us to dream beyond our immediate horizons.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
  ],

  faqs: [
    { question: "What are the eligibility criteria for Higher Secondary (Class 11) admissions?", answer: "Admissions to Standard XI (HSE) follow the DHSE Kerala single-window centralized allotment process for SSLC, CBSE, or ICSE qualified students." },
    { question: "Which Higher Secondary streams are offered at P.P.M.H.S.S.?", answer: "We offer Science (PCMB), Computer Science (PCMC), Commerce with Computer Application, and Humanities & Sociology." },
    { question: "How do I register for High School (Standards 8, 9, 10) admissions?", answer: "High School admissions can be completed directly through the school office or online inquiry during the enrollment season." },
    { question: "What are the school office contact numbers and visiting hours?", answer: "High School Office: +91 483 2711374 | HSE Office: +91 483 2714174. Open Monday to Saturday, 9:00 AM – 4:30 PM." },
  ],
};

async function seedDatabase({ force = false } = {}) {
  // Admin User
  const existingAdmin = await AdminUser.findOne({ email: "admin@ppmhss.edu" });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("Admin@123", 10);
    await AdminUser.create({
      name: "P.P.M.H.S.S. CMS Admin",
      email: "admin@ppmhss.edu",
      passwordHash,
      role: "Super Admin",
    });
    console.log("Seeded default admin user: admin@ppmhss.edu / Admin@123");
  }

  if (force) {
    await Promise.all([
      NewsEvent.deleteMany({}),
      Award.deleteMany({}),
      GalleryItem.deleteMany({}),
      AcademicStream.deleteMany({}),
      LeadershipMessage.deleteMany({}),
      Faculty.deleteMany({}),
      Facility.deleteMany({}),
      SiteSettings.deleteMany({}),
      TimelineMilestone.deleteMany({}),
      PTAMember.deleteMany({}),
      CalendarEvent.deleteMany({}),
      SyllabusDocument.deleteMany({}),
      Scholarship.deleteMany({}),
      ResourceItem.deleteMany({}),
      SchoolClub.deleteMany({}),
      AcademicTopper.deleteMany({}),
      AlumniProfile.deleteMany({}),
      FaqItem.deleteMany({}),
    ]);
  }

  if ((await NewsEvent.countDocuments()) === 0) await NewsEvent.insertMany(SEED_DATA.news);
  if ((await Award.countDocuments()) === 0) await Award.insertMany(SEED_DATA.awards);
  if ((await GalleryItem.countDocuments()) === 0) await GalleryItem.insertMany(SEED_DATA.gallery);
  if ((await AcademicStream.countDocuments()) === 0) await AcademicStream.insertMany(SEED_DATA.streams);
  if ((await LeadershipMessage.countDocuments()) === 0) await LeadershipMessage.insertMany(SEED_DATA.leadership);
  if ((await Faculty.countDocuments()) === 0) await Faculty.insertMany(SEED_DATA.faculty);
  if ((await Facility.countDocuments()) === 0) await Facility.insertMany(SEED_DATA.facilities);
  if ((await TimelineMilestone.countDocuments()) === 0) await TimelineMilestone.insertMany(SEED_DATA.milestones);
  if ((await PTAMember.countDocuments()) === 0) await PTAMember.insertMany(SEED_DATA.pta);
  if ((await CalendarEvent.countDocuments()) === 0) await CalendarEvent.insertMany(SEED_DATA.calendar);
  if ((await SyllabusDocument.countDocuments()) === 0) await SyllabusDocument.insertMany(SEED_DATA.syllabus);
  if ((await Scholarship.countDocuments()) === 0) await Scholarship.insertMany(SEED_DATA.scholarships);
  if ((await ResourceItem.countDocuments()) === 0) await ResourceItem.insertMany(SEED_DATA.resources);
  if ((await SchoolClub.countDocuments()) === 0) await SchoolClub.insertMany(SEED_DATA.clubs);
  if ((await AcademicTopper.countDocuments()) === 0) await AcademicTopper.insertMany(SEED_DATA.toppers);
  if ((await AlumniProfile.countDocuments()) === 0) await AlumniProfile.insertMany(SEED_DATA.alumni);
  if ((await FaqItem.countDocuments()) === 0) await FaqItem.insertMany(SEED_DATA.faqs);
  if ((await SiteSettings.countDocuments()) === 0) await SiteSettings.create({});

  const defaultPages = [
    { slug: "/about", pageName: "About Us", badge: "Golden Jubilee 1976–2026", title: "Fifty Years of", highlightedText: "Educational Excellence", subtitle: "Founded in 1976 under the Nediyiruppu Muslim Educational Association, serving over 4,500 students annually.", heroImages: ["/frames-about/frame_015.jpg", "/frames-about/frame_060.jpg"] },
    { slug: "/institute/vision-mission", pageName: "Vision & Mission", badge: "Institutional Charter", title: "Vision, Mission &", highlightedText: "Four Core Pillars", subtitle: "Guiding character formation, academic rigor, and community upliftment in Malappuram.", heroImages: ["/frames-about/frame_030.jpg"] },
    { slug: "/institute/administration", pageName: "Administration & PTA", badge: "Governance", title: "School Administration &", highlightedText: "PTA Committee", subtitle: "Meet our management committee, executive leadership, and Parent-Teacher Association.", heroImages: ["/frames-about/frame_045.jpg"] },
    { slug: "/academics", pageName: "Academic Programmes Hub", badge: "Academics", title: "Academic programmes", highlightedText: "", subtitle: "Strong foundations. Meaningful futures across High School (KBPE) and Higher Secondary (DHSE Kerala).", heroImages: ["/frames-labs/frame_001.jpg"] },
    { slug: "/academics/about", pageName: "About Academics", badge: "Academic Overview", title: "Academic Wings &", highlightedText: "Curriculum", subtitle: "Structured pedagogy from Class 8 to Class 12 under KBPE and DHSE Kerala.", heroImages: ["/frames-labs/frame_015.jpg"] },
    { slug: "/academics/vision", pageName: "Academic Vision", badge: "Strategic Horizons", title: "Our Vision for the", highlightedText: "Next 50 Years", subtitle: "Elevating community standards, democratizing quality pedagogy, and molding ethical citizens.", heroImages: ["/frames-about/frame_025.jpg"] },
    { slug: "/academics/mission", pageName: "Academic Mission", badge: "Foundational Charter", title: "Our Educational", highlightedText: "Mission", subtitle: "Guiding 4,500+ young minds through ethical integrity, aptitude discovery, and communal harmony.", heroImages: ["/frames-about/frame_055.jpg"] },
    { slug: "/academics/high-school", pageName: "High School (Classes 8–10)", badge: "KBPE State Board", title: "High School", highlightedText: "Section (Classes 8–10)", subtitle: "Building strong foundations across languages, sciences, mathematics, and IT.", heroImages: ["/frames-labs/frame_035.jpg"] },
    { slug: "/academics/high-school/facilities", pageName: "High School Facilities", badge: "High School Infrastructure", title: "High School", highlightedText: "Facilities & Labs", subtitle: "Smart classrooms, science labs, and computer workstations supporting secondary learners.", heroImages: ["/frames-labs/frame_045.jpg"] },
    { slug: "/academics/high-school/faculties", pageName: "High School Faculties", badge: "Educators", title: "High School", highlightedText: "Faculty Roster", subtitle: "Dedicated teachers mentoring Classes 8, 9, and 10.", heroImages: ["/frames-labs/frame_025.jpg"] },
    { slug: "/academics/higher-secondary", pageName: "Higher Secondary (Classes 11–12)", badge: "DHSE Kerala • Code 18083", title: "Higher Secondary", highlightedText: "Streams (Classes 11–12)", subtitle: "Science, Computer Science, Commerce, and Humanities pathways for university readiness.", heroImages: ["/frames-labs/frame_010.jpg"] },
    { slug: "/academics/higher-secondary/facilities", pageName: "Higher Secondary Facilities", badge: "HSE Infrastructure", title: "Higher Secondary", highlightedText: "Laboratories & Facilities", subtitle: "Dedicated Physics, Chemistry, Biology, and Computer Science labs.", heroImages: ["/frames-labs/frame_020.jpg"] },
    { slug: "/academics/higher-secondary/faculties", pageName: "Higher Secondary Faculties", badge: "HSE Educators", title: "Higher Secondary", highlightedText: "Faculty Roster", subtitle: "Experienced HSST subject specialists mentoring Plus One and Plus Two scholars.", heroImages: ["/frames-labs/frame_030.jpg"] },
    { slug: "/academics/calendar", pageName: "Academic Calendar", badge: "2025–26 Handbook", title: "Academic Calendar &", highlightedText: "Term Dates", subtitle: "Working days, examination schedules, and key institutional events.", heroImages: ["/frames-library/frame_015.jpg"] },
    { slug: "/academics/curriculum", pageName: "Curriculum & Syllabus", badge: "SCERT & DHSE", title: "Curriculum &", highlightedText: "Syllabus Downloads", subtitle: "Class-wise syllabus handbooks and learning outcomes for Classes 8 to 12.", heroImages: ["/frames-library/frame_025.jpg"] },
    { slug: "/academics/scholarships", pageName: "Scholarships & Aid", badge: "Student Welfare", title: "Scholarships &", highlightedText: "Financial Aid", subtitle: "Government merit grants and alumni endowment scholarships supporting deserving students.", heroImages: ["/frames-library/frame_040.jpg"] },
    { slug: "/admissions", pageName: "Admissions", badge: "Admissions 2026–27", title: "Admissions &", highlightedText: "Enrolment Guide", subtitle: "Step-by-step admission process, eligibility, fee structure, and online enquiry.", heroImages: ["/frames/frame_030.jpg"] },
    { slug: "/campus-life", pageName: "Campus Life", badge: "4.5-Acre Campus", title: "Vibrant", highlightedText: "Campus Life", subtitle: "Arts, sports, clubs, laboratories, and holistic student development.", heroImages: ["/frames/frame_060.jpg"] },
    { slug: "/campus-life/facilities", pageName: "Campus Facilities", badge: "Infrastructure", title: "Campus Infrastructure &", highlightedText: "Modern Facilities", subtitle: "Spanning 4.5 verdant acres in Kottukkara with 71+ smart classrooms and labs.", heroImages: ["/frames/frame_045.jpg"] },
    { slug: "/campus-life/co-curriculars", pageName: "Co-Curriculars & Clubs", badge: "Student Activities", title: "Arts, Clubs &", highlightedText: "Co-Curriculars", subtitle: "Kalolsavam arts, NSS, SPC, Science, IT, and athletics squads.", heroImages: ["/frames/frame_065.jpg"] },
    { slug: "/campus-life/achievements", pageName: "Achievements & Toppers", badge: "Hall of Fame", title: "Academic Toppers &", highlightedText: "Achievements", subtitle: "Celebrating SSLC & Plus Two Full A+ achievers and state competition winners.", heroImages: ["/frames/frame_075.jpg"] },
    { slug: "/awards", pageName: "Institutional Awards", badge: "Honors & Recognition", title: "Institutional", highlightedText: "Awards & Accolades", subtitle: "Half a century of state and district recognitions in academics, green campus, and youth leadership.", heroImages: ["/frames/frame_080.jpg"] },
    { slug: "/gallery", pageName: "Photo & Video Gallery", badge: "Visual Archive", title: "Campus Photo &", highlightedText: "Video Gallery", subtitle: "Explore campus grounds, laboratories, athletic meets, and Golden Jubilee celebrations.", heroImages: ["/frames/frame_040.jpg"] },
    { slug: "/news-events", pageName: "News & Events", badge: "Chronicles & Noticeboard", title: "News, Events &", highlightedText: "Digital Noticeboard", subtitle: "Campus headlines, upcoming milestones, urgent alerts, and official circulars.", heroImages: ["/frames/frame_050.jpg"] },
    { slug: "/alumni", pageName: "Alumni Association", badge: "OSA Global Network", title: "Alumni", highlightedText: "Association (OSA)", subtitle: "Connecting 45,000+ graduates across healthcare, technology, civil service, and academia.", heroImages: ["/frames-about/frame_075.jpg"] },
    { slug: "/contact", pageName: "Contact Us", badge: "Institutional Helpdesk", title: "Contact & Admissions", highlightedText: "Desk", subtitle: "Connect with our High School and Higher Secondary offices in Kottukkara, Kondotty.", heroImages: ["/frames/frame_020.jpg"] },
    { slug: "/portals", pageName: "Login Portals", badge: "Digital Gateways", title: "School", highlightedText: "Login Portals", subtitle: "Direct access to High School, Higher Secondary, and Alumni digital portals.", heroImages: ["/frames/frame_015.jpg"] },
    { slug: "/resources", pageName: "Academic Resources Hub", badge: "Study Repository", title: "Academic", highlightedText: "Resources & Downloads", subtitle: "Previous question papers, question banks, vacation worksheets, and official circulars.", heroImages: ["/frames-library/frame_015.jpg"] },
    { slug: "/resources/previous-papers", pageName: "Previous Question Papers", badge: "Exam Archive", title: "Previous", highlightedText: "Question Papers", subtitle: "Board and terminal examination question papers organized by class, subject, and year.", heroImages: ["/frames-library/frame_020.jpg"] },
    { slug: "/resources/question-bank", pageName: "Question Bank", badge: "Practice Sets", title: "Practice", highlightedText: "Question Bank", subtitle: "Chapter-wise practice sets and model question papers for Classes 8 to 12.", heroImages: ["/frames-library/frame_030.jpg"] },
    { slug: "/resources/holiday-worksheets", pageName: "Holiday Worksheets", badge: "Vacation Study", title: "Holiday", highlightedText: "Vacation Worksheets", subtitle: "Onam, Christmas, and Summer vacation learning packets for students.", heroImages: ["/frames-library/frame_045.jpg"] },
    { slug: "/resources/downloads", pageName: "Circulars & Forms", badge: "Official Downloads", title: "Circulars, Timetables &", highlightedText: "Application Forms", subtitle: "Government Orders, exam timetables, TC requests, bonafide, and scholarship forms.", heroImages: ["/frames-library/frame_050.jpg"] },
  ];

  for (const p of defaultPages) {
    await PageContent.updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true });
  }
}

if (require.main === module) {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ppmhss_cms";
  mongoose
    .connect(uri)
    .then(async () => {
      console.log("Connected to MongoDB:", uri);
      await seedDatabase({ force: true });
      console.log("Database seeded successfully!");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Seed error:", err);
      process.exit(1);
    });
}

module.exports = { seedDatabase };

