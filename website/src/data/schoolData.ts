export interface StatItem {
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface AcademicStream {
  id: string;
  name: string;
  code: string;
  level: "High School" | "Higher Secondary";
  subjects: string[];
  careerProspects: string[];
  description: string;
  intakeCapacity: string;
  features: string[];
  image: string;
  badgeColor: string;
}

export interface LeadershipMessage {
  id: string;
  role: string;
  name: string;
  title: string;
  image: string;
  shortQuote: string;
  fullMessage: string[];
  designationNote: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  highlight?: string;
  category?: string;
  tag: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  image: string;
}

export interface NewsEventItem {
  id: string;
  title: string;
  date: string;
  category: "Academics" | "Sports" | "Arts" | "Notice" | "Golden Jubilee";
  summary: string;
  content: string;
  image: string;
  isUrgent?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Campus" | "Academics" | "Sports" | "Arts & Culture" | "Events & Celebrations";
  image: string;
  aspectRatio: "portrait" | "landscape" | "square";
  description: string;
  date: string;
}

export const SCHOOL_INFO = {
  name: "P.P.M.H.S.S. Kottukkara",
  fullName: "Panakkad Pookoyathangal Memorial Higher Secondary School",
  mottoArabic: "العلم نور",
  mottoEnglish: "Al-Ilmu Noor — Knowledge is Light",
  establishedYear: 1976,
  goldenJubileeYear: 2026,
  schoolCode: "18083",
  management: "Nediyiruppu Muslim Educational Association",
  managementReg: "Reg. under Societies Registration Act 1860, Reg. No. S. 22/75",
  affiliations: [
    "Kerala Board of Public Examinations (KBPE)",
    "Directorate of Higher Secondary Education (DHSE Kerala)"
  ],
  vision: "To provide quality education par excellence for everyone and to hold high standards of education for the community.",
  mission: "To promote value-based education, helping students discover their aptitudes and realize their potential by boosting their self-confidence and creative-thinking skills, while providing an inclusive and harmonious educational atmosphere for students of all communities and social strata.",
  contact: {
    address: "Kottukkara, Kondotty, Malappuram District, Kerala – 673638, India",
    phoneHS: "+91 483 2711374",
    phoneHSE: "+91 483 2714174",
    email: "ppmhss@gmail.com",
    officeHours: "Monday to Saturday: 9:00 AM – 4:30 PM (IST)",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15655.452818951239!2d75.9529367!3d11.1448378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64e405a01fbaf%3A0xa6005b6fa72e50c4!2sPPMHSS%20Kottukkara!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
  }
};

export const KEY_STATS: StatItem[] = [
  {
    value: "50+",
    label: "Years of Heritage",
    description: "Serving the educational aspirations of Malappuram since 1976",
    iconName: "Award"
  },
  {
    value: "4,500+",
    label: "Scholars Enrolled",
    description: "Over 50% female student enrollment driving regional progress",
    iconName: "Users"
  },
  {
    value: "160+",
    label: "Faculty & Mentors",
    description: "Experienced educators dedicated to academic & moral character",
    iconName: "GraduationCap"
  },
  {
    value: "71+",
    label: "Class Divisions",
    description: "Digitally equipped smart learning environments across sections",
    iconName: "School"
  }
];

export const ACADEMIC_STREAMS: AcademicStream[] = [
  {
    id: "science",
    name: "Science (PCMB)",
    code: "HSE-SCI-01",
    level: "Higher Secondary",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "English", "Language"],
    careerProspects: ["Medicine & Healthcare", "Engineering & Tech", "Biotechnology & Research"],
    description: "Pre-university science with modern laboratories and integrated NEET/JEE coaching.",
    intakeCapacity: "4 Batches • 240 Seats",
    features: ["Dedicated Research & Chemistry Labs", "NEET & JEE Foundation Sessions", "Science Congress Mentorship"],
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    badgeColor: "navy"
  },
  {
    id: "computer-science",
    name: "Computer Science (PCMC)",
    code: "HSE-CS-02",
    level: "Higher Secondary",
    subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science", "English", "Language"],
    careerProspects: ["Software Engineering & AI", "Data Science & Cloud", "Robotics & Electronics"],
    description: "Mathematics, physical sciences, and modern computing with Python and C++ programming.",
    intakeCapacity: "2 Batches • 120 Seats",
    features: ["100+ Networked Modern Terminals", "Python & Algorithm Laboratories", "Coding Club & Hackathons"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    badgeColor: "navy"
  },
  {
    id: "commerce",
    name: "Commerce with Computer Application",
    code: "HSE-COM-03",
    level: "Higher Secondary",
    subjects: ["Accountancy", "Business Studies", "Economics", "Computer Application", "English", "Language"],
    careerProspects: ["Chartered Accountancy (CA, CMA)", "Banking & Finance", "Corporate Management (BBA/MBA)"],
    description: "Business studies, accountancy, computerized systems, and CA Foundation orientation.",
    intakeCapacity: "3 Batches • 180 Seats",
    features: ["Tally & GST Accounting Suite", "Commerce Seminars & Market Simulation", "CA Foundation Orientation"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    badgeColor: "gold"
  },
  {
    id: "humanities-sociology",
    name: "Humanities & Sociology",
    code: "HSE-HUM-04",
    level: "Higher Secondary",
    subjects: ["History", "Economics", "Political Science", "Sociology", "English", "Language"],
    careerProspects: ["Civil Services (UPSC / Kerala PSC)", "Law & Legal Studies (CLAT)", "Public Policy & Media"],
    description: "Liberal arts covering history, political science, sociology, and civil services foundation.",
    intakeCapacity: "3 Batches • 180 Seats",
    features: ["Model Parliament & Debate Forums", "Civil Service Foundation Guidance", "Field Socio-Economic Research"],
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
    badgeColor: "slate"
  },
  {
    id: "high-school",
    name: "High School Section (Classes 8–10)",
    code: "HS-KBPE",
    level: "High School",
    subjects: ["Malayalam / Arabic / Urdu", "English", "Hindi", "Social Science", "General Science", "Mathematics", "IT"],
    careerProspects: ["Pre-Higher Secondary Foundation", "NTSE & NMMS Scholarships", "State Kalolsavam"],
    description: "Kerala State Syllabus (KBPE) with strong conceptual grounding, moral character, and smart IT labs.",
    intakeCapacity: "40+ Divisions",
    features: ["Smart classroom multimedia modules", "Experiential laboratory learning", "Continuous formative mentorship"],
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    badgeColor: "navy"
  }
];

export const LEADERSHIP_MESSAGES: LeadershipMessage[] = [
  {
    id: "manager",
    role: "School Manager",
    name: "Sayyid Munavvar Ali Shihab Thangal",
    title: "Preserving a 50-Year Legacy of Service",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    designationNote: "President, Nediyiruppu Muslim Educational Association",
    shortQuote: "True education is not merely the acquisition of facts, but the cultivation of moral conscience, humility, and dedication to society.",
    fullMessage: [
      "Welcome to P.P.M.H.S.S. Kottukkara as we mark 50 golden years of educational service to the community. When our visionary elders established the Nediyiruppu Muslim Educational Association under Act 1860 (Reg. No. S. 22/75), they planted a seed with 112 students and 3 divisions.",
      "Today, seeing this institution blossom into a sanctuary of learning for over 4,500 students each year—with more than half being inspiring young women—is a testimony to our community's trust and dedication.",
      "As we enter our next fifty years, we remain faithful to the motto on our crest: 'العلم نور' (Knowledge is Light). We strive to illuminate every student's path with intellectual excellence and moral dignity."
    ]
  },
  {
    id: "secretary",
    role: "General Secretary",
    name: "K. Mohammed Kutty Haji",
    title: "Empowering Every Student Across All Strata",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    designationNote: "General Secretary, Nediyiruppu Muslim Educational Association",
    shortQuote: "Our mission has always been simple: ensuring that financial constraints never hinder a deserving child from reaching their highest potential.",
    fullMessage: [
      "The Nediyiruppu Muslim Educational Association was conceived with a clear mission: democratizing quality education. For five decades, P.P.M.H.S.S. Kottukkara has stood as a beacon of affordable, high-caliber, and inclusive education.",
      "We have systematically modernized our campus—upgrading to 71+ smart classrooms, advanced laboratories, modern IT centers, and a comprehensive library. Above all, we value our harmonious, inclusive, and disciplined atmosphere.",
      "We warmly invite parents and well-wishers to partner with us as we strengthen our campus infrastructure to international standards."
    ]
  },
  {
    id: "principal",
    role: "Principal (HSE)",
    name: "Dr. Abdul Rasheed P.",
    title: "Preparing Resilient, Future-Ready Thinkers",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    designationNote: "Higher Secondary Section, P.P.M.H.S.S. Kottukkara",
    shortQuote: "Higher secondary education is the gateway to higher aspirations. We balance academic rigor with character building and career clarity.",
    fullMessage: [
      "At P.P.M.H.S.S. Higher Secondary Section, our academic philosophy centers on empowering students to realize their highest personal and intellectual potential. Across Science, Computer Science, Commerce, and Humanities, our students consistently achieve commendable state results.",
      "Beyond textbooks, our active wings—such as the National Service Scheme (NSS), National Cadet Corps (NCC), and Career Guidance Cell—instill resilience, teamwork, and civic pride.",
      "Every student who joins our campus is provided individual attention and mentorship to excel in board exams as well as national entrance tests."
    ]
  },
  {
    id: "headmaster",
    role: "Headmaster (HS)",
    name: "K.T. Hamza Master",
    title: "Foundations of Curiosity, Ethics & Care",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    designationNote: "High School Section, P.P.M.H.S.S. Kottukkara",
    shortQuote: "The secondary school years form the bedrock of an individual's character, inquisitiveness, and lifelong love for discovery.",
    fullMessage: [
      "In the High School section of P.P.M.H.S.S. Kottukkara, our goal is to ignite curious minds and shape compassionate citizens. Our faculty brings immense warmth and pedagogical expertise, ensuring that learning is meaningful and engaging.",
      "From state-level recognition in the Kerala School Kalolsavam and Science Congress to disciplined contingents in the Student Police Cadet (SPC), our students prove their capabilities in every arena.",
      "We take pride in our harmonious campus where every student finds encouragement, support, and an opportunity to excel."
    ]
  }
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "1976",
    tag: "FOUNDATION",
    title: "Founding of PPM High School",
    description: "Established under the visionary leadership of Nediyiruppu Muslim Educational Association with 3 class divisions and 112 students to uplift education in the rural Kondotty belt."
  },
  {
    year: "1988",
    tag: "INFRASTRUCTURE",
    title: "Campus Expansion & First Science Labs",
    description: "Acquisition of additional land to create the 4.5-acre campus, accompanied by dedicated physics, chemistry, and biology laboratory blocks."
  },
  {
    year: "2000",
    tag: "MILESTONE",
    title: "Upgrade to Higher Secondary School",
    description: "Upgraded to Higher Secondary status (DHSE School Code: 18083) by the Government of Kerala, commencing Science and Commerce streams."
  },
  {
    year: "2010",
    tag: "ACADEMICS",
    title: "Humanities Stream & ICT Modernization",
    description: "Introduced the Humanities stream and established high-speed computer labs in collaboration with KITE Kerala for digital literacy."
  },
  {
    year: "2020",
    tag: "DIGITALIZATION",
    title: "Hi-Tech Digital Classrooms Across Wings",
    description: "Full transformation of all high school and higher secondary classrooms into multimedia-enabled smart classrooms with broadband connectivity."
  },
  {
    year: "2026",
    tag: "GOLDEN JUBILEE",
    title: "Golden Jubilee & Vision 2030",
    description: "Celebrating 50 golden years of educational light with 4,500+ scholars, modern digital learning pods, and worldwide alumni endowment programs."
  }
];

export const CAMPUS_FACILITIES: FacilityItem[] = [
  {
    id: "smart-classrooms",
    title: "71+ Digital Smart Classrooms",
    category: "Academic Infrastructure",
    description: "Equipped with interactive digital panels, high-speed connectivity, and multimedia presentation tools.",
    features: ["Interactive Touch Panels", "Ergonomic Student Seating", "Audio-Visual Teaching Aids"],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "science-laboratories",
    title: "Modern Science Laboratories",
    category: "Research & Experimentation",
    description: "Fully equipped Physics, Chemistry, and Biology laboratories with individual student experimental stations.",
    features: ["Individual Workstations & Burners", "Digital Microscopes & Equipment", "Experienced Lab Demonstrators"],
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "computer-lab",
    title: "Advanced Computer Lab",
    category: "Digital Technology",
    description: "Over 100 networked workstations running Linux and Windows with dedicated Python and C++ environments.",
    features: ["100+ Networked Workstations", "High-Speed Optical Fiber Internet", "Programming & Web Design Lab"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "library-resource",
    title: "Central Library & Reading Hall",
    category: "Intellectual Resources",
    description: "Housing 15,000+ volumes, classical and regional literature, periodicals, and quiet reading spaces.",
    features: ["15,000+ Books & Reference Volumes", "Quiet Study & Reference Tables", "Periodicals & Educational Journals"],
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "sports-complex",
    title: "Athletic Arena & Multi-Sport Grounds",
    category: "Sports & Physical Education",
    description: "Spacious outdoor grounds for Football, Cricket, Badminton, Volleyball, and Track & Field events.",
    features: ["Full-Size Football & Cricket Pitch", "Volleyball & Badminton Courts", "Regular District Sports Training"],
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "youth-wings",
    title: "Youth Wings: NCC, NSS & SPC",
    category: "Leadership & Civic Discipline",
    description: "Active student contingents in NCC, NSS, and SPC building leadership, discipline, and community service.",
    features: ["Ceremonial Parade Contingents", "Community Social Service Drives", "Disaster Preparedness Training"],
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80"
  }
];

export const MISSION_PILLARS = [
  {
    number: "01",
    title: "Value-Based Education",
    subtitle: "Moral Character & Integrity",
    description: "Nurturing empathy, personal honor, and social responsibility alongside academic learning. Character and ethical conduct form the core of education.",
    icon: "ShieldCheck",
    color: "navy"
  },
  {
    number: "02",
    title: "Aptitude Discovery",
    subtitle: "Individual Potential Realization",
    description: "Identifying each child's innate gifts early. Through specialized clubs, arts exhibitions, science fairs, and career guidance, we help every student excel.",
    icon: "Compass",
    color: "navy"
  },
  {
    number: "03",
    title: "Creative & Critical Thinking",
    subtitle: "Transcending Rote Learning",
    description: "Fostering analytical curiosity, inquiry-based STEM methodologies, public discourse, and digital craftsmanship for higher education success.",
    icon: "Lightbulb",
    color: "navy"
  },
  {
    number: "04",
    title: "Inclusive & Harmonious Atmosphere",
    subtitle: "Equal Access for All",
    description: "Providing a welcoming, safe, and supportive school environment for students of all communities and socioeconomic backgrounds, true to our 1976 charter.",
    icon: "HeartHandshake",
    color: "navy"
  }
];

export const VISION_IMPERATIVES = [
  {
    title: "Democratizing Academic Excellence",
    description: "Providing benchmark quality educational opportunities to every family in Malappuram regardless of economic circumstances.",
    quote: "True education belongs to all, elevating the entire community together."
  },
  {
    title: "Catalyzing Regional Transformation",
    description: "Continuing our 50-year legacy as the intellectual anchor of Kottukkara and Kondotty, driving social mobility and female education.",
    quote: "Over 50% female students transforming generations of households."
  },
  {
    title: "Future-Ready Responsible Citizens",
    description: "Equipping youth with modern technological fluencies, ethical values, and communication skills to thrive in premier institutions.",
    quote: "Rooted in authentic character, soaring toward global horizons."
  }
];

export const NEWS_AND_EVENTS: NewsEventItem[] = [
  {
    id: "golden-jubilee-kickoff",
    title: "P.P.M.H.S.S. Golden Jubilee (1976–2026) Celebrations Unveiled",
    date: "November 2026",
    category: "Golden Jubilee",
    isUrgent: true,
    summary: "School Management and Alumni Association announce a schedule of academic seminars, cultural programs, and facility upgrades commemorating 50 years.",
    content: "The Nediyiruppu Muslim Educational Association officially inaugurated the Golden Jubilee countdown for P.P.M.H.S.S. Kottukkara. A special commemorative academic building and global alumni reunion will mark this milestone year.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "hse-admissions-open",
    title: "Higher Secondary Admissions 2026–27 Information",
    date: "Updated Weekly",
    category: "Academics",
    isUrgent: true,
    summary: "Single-window allotment guidance desks open for Science, Computer Science, Commerce, and Humanities streams under the DHSE Kerala portal.",
    content: "Prospective students seeking admission to Standard XI (HSE) are invited to apply. Guidance desks are active at the school campus to assist parents and candidates with combination choices and document verification.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "kalolsavam-champions",
    title: "P.P.M.H.S.S. Troupes Excel at Sub-District School Kalolsavam",
    date: "October 2026",
    category: "Arts",
    summary: "Students secure top honors in Oppana, Mappilappattu, Urdu Recitation, and Elocution, qualifying for the District and State Kalolsavam.",
    content: "Our cultural troupes secured over 18 'A' Grades in the sub-district arts festival. Management and staff congratulated all student participants and mentors.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "science-fair-innovations",
    title: "Students Win Recognition at District Children's Science Congress",
    date: "September 2026",
    category: "Academics",
    summary: "An eco-friendly agricultural model developed by our Higher Secondary Science students received appreciation from visiting scientists.",
    content: "Guided by the Department of Physics and Chemistry, our student researchers demonstrated an inventive solution for biodegradable agricultural mulch films.",
    image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "annual-sports-meet",
    title: "50th Annual Athletics Meet Concludes on Campus Ground",
    date: "August 2026",
    category: "Sports",
    summary: "Over 2,000 student athletes participated in track and field competitions across senior and junior divisions with great enthusiasm.",
    content: "The three-day athletic meet showcased sportsmanship and teamwork, culminating in a ceremonial parade and prize distribution by distinguished guests.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "spc-passing-out",
    title: "Student Police Cadet (SPC) Ceremonial Passing-Out Parade",
    date: "July 2026",
    category: "Notice",
    summary: "A ceremonial salute was presented to the outgoing batch of cadets who completed civic leadership and disaster management training.",
    content: "District officials reviewed the parade. Cadets were commended for their active service in road-safety drives, flood-relief preparedness, and campus discipline.",
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "P.P.M.H.S.S. Campus Central Academic Quadrangle",
    category: "Campus",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "landscape",
    description: "The verdant, multi-storied academic blocks of P.P.M.H.S.S. Kottukkara bathed in morning light.",
    date: "2026"
  },
  {
    id: "g2",
    title: "Chemistry & Molecular Science Laboratory",
    category: "Academics",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "portrait",
    description: "Higher Secondary students conducting volumetric titration experiments under faculty supervision.",
    date: "2026"
  },
  {
    id: "g3",
    title: "Computer Science & Programming Lab",
    category: "Academics",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "landscape",
    description: "Students engaged in algorithmic programming, Python coding, and database design.",
    date: "2026"
  },
  {
    id: "g4",
    title: "Annual Sports Meet Athletics Competition",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "landscape",
    description: "Student sprinters competing in the track events during the 50th Annual Athletics Meet.",
    date: "2026"
  },
  {
    id: "g5",
    title: "Sub-District School Kalolsavam Performance",
    category: "Arts & Culture",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    description: "Musical and theatrical recitals during the Sub-District Kalolsavam celebrations.",
    date: "2026"
  },
  {
    id: "g6",
    title: "Golden Jubilee Commemorative Assembly (1976–2026)",
    category: "Events & Celebrations",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "landscape",
    description: "Students, teachers, and management gathering to celebrate 50 years of educational service.",
    date: "2026"
  },
  {
    id: "g7",
    title: "Digital Smart Classroom Interactive Session",
    category: "Academics",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "portrait",
    description: "Collaborative learning and multimedia presentations in our digital smart divisions.",
    date: "2026"
  },
  {
    id: "g8",
    title: "Central Library & Research Reference Hall",
    category: "Campus",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "landscape",
    description: "Students reading among the reference collections at the knowledge resource center.",
    date: "2026"
  },
  {
    id: "g9",
    title: "District Inter-School Football Match",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "square",
    description: "P.P.M.H.S.S. senior football squad competing in the district championship tournament.",
    date: "2026"
  },
  {
    id: "g10",
    title: "Student Police Cadet (SPC) Ceremonial Guard",
    category: "Events & Celebrations",
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "landscape",
    description: "Cadet squad standing in ceremonial formation during the annual campus parade.",
    date: "2026"
  },
  {
    id: "g11",
    title: "Annual Calligraphy & Fine Arts Exhibition",
    category: "Arts & Culture",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "landscape",
    description: "Arabic calligraphy and artistic works crafted by student creators.",
    date: "2026"
  },
  {
    id: "g12",
    title: "National Service Scheme (NSS) Campus Green Drive",
    category: "Campus",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    aspectRatio: "portrait",
    description: "NSS student volunteers planting saplings across the Kottukkara campus boundary.",
    date: "2026"
  }
];

export const FREQUENT_QUESTIONS = [
  {
    question: "What are the eligibility criteria for Higher Secondary (Class 11) admissions?",
    answer: "Admissions to Standard XI (HSE) are conducted in accordance with the Directorate of Higher Secondary Education (DHSE Kerala) single-window centralized allotment process. Applicants must have passed the SSLC (Kerala Board), CBSE Class 10, ICSE, or equivalent examinations with qualifying grades."
  },
  {
    question: "Which Higher Secondary streams and combinations are offered at P.P.M.H.S.S.?",
    answer: "We offer 4 premier streams: 1) Science (Physics, Chemistry, Mathematics, Biology), 2) Computer Science (Physics, Chemistry, Mathematics, Computer Science), 3) Commerce (Accountancy, Business Studies, Economics, Computer Applications), and 4) Humanities & Sociology (History, Economics, Political Science, Sociology)."
  },
  {
    question: "How do I register for High School (Standards 8, 9, 10) admissions?",
    answer: "High School admissions can be completed directly through the school office or online inquiry during the designated enrollment season. Priority is granted to neighborhood residents, transfers with TC, and siblings of existing students."
  },
  {
    question: "What youth and co-curricular programs are active on campus?",
    answer: "P.P.M.H.S.S. hosts active units of the National Cadet Corps (NCC), National Service Scheme (NSS), Student Police Cadet (SPC), Scout & Guides, Junior Red Cross (JRC), Science Club, Math Club, IT Club, Arts & Literary Circle, and certified sports coaching."
  },
  {
    question: "What are the school office contact numbers and visiting hours?",
    answer: "The High School Office can be contacted at +91 483 2711374 and the Higher Secondary Office at +91 483 2714174. In-person office visits are welcomed Monday through Saturday between 9:00 AM and 4:30 PM."
  }
];

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  awardedBy: string;
  category: "Academic" | "Environment" | "Civic & Youth" | "Arts & Sports";
  description: string;
  image: string;
}

export const INSTITUTIONAL_AWARDS: AwardItem[] = [
  {
    id: "award-1",
    title: "Best Higher Secondary School Trophy",
    year: "2025",
    awardedBy: "Dept. of General Education, Kerala",
    category: "Academic",
    description: "Recognized for top board pass percentages across Science, Commerce, and Humanities streams in Kondotty Sub-District.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "award-2",
    title: "State Green Campus Clean School Award",
    year: "2024",
    awardedBy: "Haritha Keralam & Pollution Control Board",
    category: "Environment",
    description: "Honored for plastic-free campus protocols, solar energy adoption, and 1,000+ native trees across 4.5 acres.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "award-3",
    title: "Outstanding Student Police Cadet (SPC) Unit",
    year: "2025",
    awardedBy: "District Police Chief, Malappuram",
    category: "Civic & Youth",
    description: "Awarded for exemplary community service, traffic awareness drives, and disciplined ceremonial parades.",
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "award-4",
    title: "Revenue District Kalolsavam Champions",
    year: "2025",
    awardedBy: "Malappuram District School Kalolsavam",
    category: "Arts & Sports",
    description: "First-place overall trophy for Oppana, Mappilappattu, Arabic recitation, and literary competitions.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "award-5",
    title: "100% SSLC Excellence Citation",
    year: "2025",
    awardedBy: "Kerala Board of Public Examinations",
    category: "Academic",
    description: "Consecutive 100% pass record with record Full A+ achievers across Malayalam and English medium divisions.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "award-6",
    title: "State Science Congress Best Innovation",
    year: "2024",
    awardedBy: "SCERT Kerala Sasthrolsavam",
    category: "Academic",
    description: "Selected at the state-level science fair for student-built renewable energy and water purification models.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "award-7",
    title: "Best NSS Social Service Contingent",
    year: "2024",
    awardedBy: "Directorate of Higher Secondary Education",
    category: "Civic & Youth",
    description: "Commended for blood donation camps, palliative care outreach, and neighborhood literacy initiatives.",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "award-8",
    title: "Sub-District Athletics Overall Trophy",
    year: "2025",
    awardedBy: "Kondotty Sub-District Sports Council",
    category: "Arts & Sports",
    description: "Champions across track & field, football, and volleyball divisions at the annual inter-school athletic meet.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80"
  }
];
