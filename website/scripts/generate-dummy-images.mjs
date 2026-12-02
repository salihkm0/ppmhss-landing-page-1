import fs from "fs";
import path from "path";

const targetDir = path.join(process.cwd(), "public/images/dummy");
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// Helper to generate SVG card
function createSvgImage({
  title,
  subtitle,
  category,
  iconType,
  width = 1200,
  height = 800,
  theme = "navy", // "navy", "emerald", "gold", "slate", "purple"
}) {
  const themes = {
    navy: {
      bg1: "#0A1A5C",
      bg2: "#050C2B",
      accent: "#38BDF8",
      badgeBg: "rgba(255,255,255,0.12)",
      badgeText: "#93C5FD",
      iconBg: "rgba(56,189,248,0.15)",
      iconStroke: "#38BDF8",
    },
    emerald: {
      bg1: "#064E3B",
      bg2: "#022C22",
      accent: "#34D399",
      badgeBg: "rgba(52,211,153,0.15)",
      badgeText: "#6EE7B7",
      iconBg: "rgba(52,211,153,0.15)",
      iconStroke: "#34D399",
    },
    gold: {
      bg1: "#78350F",
      bg2: "#451A03",
      accent: "#FBBF24",
      badgeBg: "rgba(251,191,36,0.15)",
      badgeText: "#FDE68A",
      iconBg: "rgba(251,191,36,0.15)",
      iconStroke: "#FBBF24",
    },
    slate: {
      bg1: "#1E293B",
      bg2: "#0F172A",
      accent: "#94A3B8",
      badgeBg: "rgba(148,163,184,0.15)",
      badgeText: "#CBD5E1",
      iconBg: "rgba(148,163,184,0.15)",
      iconStroke: "#94A3B8",
    },
    purple: {
      bg1: "#3B0764",
      bg2: "#1E1B4B",
      accent: "#C084FC",
      badgeBg: "rgba(192,132,252,0.15)",
      badgeText: "#E9D5FF",
      iconBg: "rgba(192,132,252,0.15)",
      iconStroke: "#C084FC",
    },
  };

  const t = themes[theme] || themes.navy;

  // Icons mapping
  let iconSvg = "";
  if (iconType === "school" || iconType === "campus") {
    iconSvg = `
      <path d="M60 25 L10 50 L110 50 Z" fill="none" stroke="${t.iconStroke}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="25" y="50" width="70" height="50" fill="none" stroke="${t.iconStroke}" stroke-width="4"/>
      <rect x="40" y="65" width="15" height="35" fill="${t.iconStroke}" opacity="0.3"/>
      <rect x="65" y="65" width="15" height="35" fill="${t.iconStroke}" opacity="0.3"/>
      <circle cx="60" cy="38" r="5" fill="${t.iconStroke}"/>
    `;
  } else if (iconType === "science" || iconType === "lab") {
    iconSvg = `
      <path d="M50 20 L70 20 L70 45 L95 85 A10 10 0 0 1 85 100 L35 100 A10 10 0 0 1 25 85 L50 45 Z" fill="none" stroke="${t.iconStroke}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="45" y1="20" x2="75" y2="20" stroke="${t.iconStroke}" stroke-width="4"/>
      <path d="M38 80 Q60 70 82 80 L85 92 Q60 85 35 92 Z" fill="${t.iconStroke}" opacity="0.4"/>
      <circle cx="55" cy="65" r="4" fill="${t.iconStroke}"/>
      <circle cx="65" cy="55" r="3" fill="${t.iconStroke}"/>
    `;
  } else if (iconType === "computer" || iconType === "it") {
    iconSvg = `
      <rect x="20" y="25" width="80" height="50" rx="4" fill="none" stroke="${t.iconStroke}" stroke-width="4"/>
      <line x1="15" y1="85" x2="105" y2="85" stroke="${t.iconStroke}" stroke-width="5" stroke-linecap="round"/>
      <path d="M45 75 L40 85 M75 75 L80 85" stroke="${t.iconStroke}" stroke-width="4"/>
      <polyline points="45,45 35,50 45,55" fill="none" stroke="${t.iconStroke}" stroke-width="3"/>
      <polyline points="75,45 85,50 75,55" fill="none" stroke="${t.iconStroke}" stroke-width="3"/>
      <line x1="63" y1="42" x2="57" y2="58" stroke="${t.iconStroke}" stroke-width="3"/>
    `;
  } else if (iconType === "commerce" || iconType === "chart") {
    iconSvg = `
      <rect x="20" y="20" width="80" height="80" rx="8" fill="none" stroke="${t.iconStroke}" stroke-width="4"/>
      <line x1="30" y1="80" x2="90" y2="80" stroke="${t.iconStroke}" stroke-width="3"/>
      <rect x="35" y="55" width="10" height="25" fill="${t.iconStroke}" opacity="0.5"/>
      <rect x="55" y="40" width="10" height="40" fill="${t.iconStroke}" opacity="0.7"/>
      <rect x="75" y="30" width="10" height="50" fill="${t.iconStroke}"/>
      <polyline points="35,50 55,35 75,25 90,20" fill="none" stroke="${t.iconStroke}" stroke-width="3" stroke-linecap="round"/>
    `;
  } else if (iconType === "book" || iconType === "humanities" || iconType === "library") {
    iconSvg = `
      <path d="M60 35 C50 25 30 25 20 30 L20 85 C30 80 50 80 60 90 C70 80 90 80 100 85 L100 30 C90 25 70 25 60 35 Z" fill="none" stroke="${t.iconStroke}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="60" y1="35" x2="60" y2="90" stroke="${t.iconStroke}" stroke-width="4"/>
      <line x1="30" y1="45" x2="50" y2="45" stroke="${t.iconStroke}" stroke-width="2.5"/>
      <line x1="30" y1="58" x2="50" y2="58" stroke="${t.iconStroke}" stroke-width="2.5"/>
      <line x1="70" y1="45" x2="90" y2="45" stroke="${t.iconStroke}" stroke-width="2.5"/>
      <line x1="70" y1="58" x2="90" y2="58" stroke="${t.iconStroke}" stroke-width="2.5"/>
    `;
  } else if (iconType === "user" || iconType === "leader") {
    iconSvg = `
      <circle cx="60" cy="45" r="20" fill="none" stroke="${t.iconStroke}" stroke-width="4"/>
      <path d="M25 95 C25 75 40 68 60 68 C80 68 95 75 95 95" fill="none" stroke="${t.iconStroke}" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (iconType === "sports" || iconType === "trophy") {
    iconSvg = `
      <path d="M35 25 L85 25 L80 60 C80 75 65 80 60 80 C55 80 40 75 40 60 Z" fill="none" stroke="${t.iconStroke}" stroke-width="4"/>
      <path d="M35 32 C20 32 20 50 36 55" fill="none" stroke="${t.iconStroke}" stroke-width="3.5"/>
      <path d="M85 32 C100 32 100 50 84 55" fill="none" stroke="${t.iconStroke}" stroke-width="3.5"/>
      <line x1="60" y1="80" x2="60" y2="92" stroke="${t.iconStroke}" stroke-width="4"/>
      <line x1="45" y1="92" x2="75" y2="92" stroke="${t.iconStroke}" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (iconType === "arts" || iconType === "culture") {
    iconSvg = `
      <path d="M30 40 C30 25 50 25 60 35 C70 25 90 25 90 40 C90 60 60 85 60 85 C60 85 30 60 30 40 Z" fill="none" stroke="${t.iconStroke}" stroke-width="4"/>
      <circle cx="60" cy="50" r="10" fill="${t.iconStroke}" opacity="0.3"/>
    `;
  } else {
    // Default graduation cap
    iconSvg = `
      <polygon points="60,25 15,45 60,65 105,45" fill="none" stroke="${t.iconStroke}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M35 55 L35 75 C35 85 60 92 60 92 C60 92 85 85 85 75 L85 55" fill="none" stroke="${t.iconStroke}" stroke-width="4"/>
      <line x1="95" y1="50" x2="95" y2="80" stroke="${t.iconStroke}" stroke-width="3"/>
      <circle cx="95" cy="82" r="3" fill="${t.iconStroke}"/>
    `;
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bg1}"/>
      <stop offset="100%" stop-color="${t.bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="30%" r="60%">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
    </pattern>
  </defs>

  <!-- Background Base -->
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>

  <!-- Subtle Ambient Circles -->
  <circle cx="85%" cy="20%" r="180" fill="${t.accent}" opacity="0.06"/>
  <circle cx="15%" cy="85%" r="220" fill="${t.accent}" opacity="0.04"/>

  <!-- Inner Frame Card -->
  <rect x="40" y="40" width="${width - 80}" height="${height - 80}" rx="28" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>

  <!-- Category Badge (Top Left) -->
  <g transform="translate(80, 80)">
    <rect width="${Math.max(category.length * 11 + 32, 140)}" height="36" rx="18" fill="${t.badgeBg}" stroke="rgba(255,255,255,0.15)"/>
    <text x="${Math.max(category.length * 11 + 32, 140) / 2}" y="23" text-anchor="middle" fill="${t.badgeText}" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" letter-spacing="1">${category.toUpperCase()}</text>
  </g>

  <!-- Watermark Header (Top Right) -->
  <g transform="translate(${width - 280}, 95)">
    <text x="0" y="0" fill="rgba(255,255,255,0.4)" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" letter-spacing="1.5">P.P.M.H.S.S. KOTTUKKARA</text>
    <text x="0" y="16" fill="rgba(255,255,255,0.25)" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="600">ESTD. 1976 • GOLDEN JUBILEE</text>
  </g>

  <!-- Central Graphic Icon Shield -->
  <g transform="translate(${width / 2 - 60}, ${height / 2 - 90})">
    <circle cx="60" cy="60" r="64" fill="${t.iconBg}" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
    ${iconSvg}
  </g>

  <!-- Title & Subtitle (Centered Bottom) -->
  <g transform="translate(${width / 2}, ${height / 2 + 75})">
    <text x="0" y="0" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" letter-spacing="-0.5">${title}</text>
    <text x="0" y="32" text-anchor="middle" fill="rgba(255,255,255,0.7)" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="500">${subtitle}</text>
  </g>

  <!-- Bottom Accent Bar -->
  <rect x="80" y="${height - 65}" width="${width - 160}" height="2" fill="rgba(255,255,255,0.08)"/>
  <rect x="${width / 2 - 50}" y="${height - 66}" width="100" height="4" rx="2" fill="${t.accent}"/>
</svg>`;
}

const imagesToCreate = [
  // Hero & Campus
  { filename: "hero-campus.svg", title: "Panakkad Pookoyathangal Memorial HSS", subtitle: "Inspiring Minds • Empowering Generations • Shaping Tomorrow's Leaders", category: "Campus Overview", iconType: "school", theme: "navy" },
  { filename: "campus-heritage.svg", title: "50-Year Heritage of Excellence", subtitle: "Founded in 1976 under Nediyiruppu Muslim Educational Association", category: "Golden Jubilee", iconType: "school", theme: "navy" },

  // Leadership (Avatars)
  { filename: "leader-manager.svg", title: "Sayyid Munavvar Ali Shihab Thangal", subtitle: "President, Nediyiruppu MEA & School Manager", category: "School Management", iconType: "leader", theme: "navy" },
  { filename: "leader-secretary.svg", title: "K. Mohammed Kutty Haji", subtitle: "General Secretary, Nediyiruppu MEA", category: "Governance", iconType: "leader", theme: "emerald" },
  { filename: "leader-principal.svg", title: "Dr. Abdul Rasheed P.", subtitle: "Principal, Higher Secondary Section (HSE)", category: "Academic Administration", iconType: "leader", theme: "gold" },
  { filename: "leader-headmaster.svg", title: "K.T. Hamza Master", subtitle: "Headmaster, High School Section (HS)", category: "Secondary Administration", iconType: "leader", theme: "slate" },

  // Academic Streams
  { filename: "stream-science.svg", title: "Science Stream (PCMB)", subtitle: "Physics, Chemistry, Mathematics, Biology & NEET/JEE Coaching", category: "Higher Secondary", iconType: "science", theme: "navy" },
  { filename: "stream-cs.svg", title: "Computer Science (PCMC)", subtitle: "Programming, Python, C++, Algorithms & AI Foundation", category: "Higher Secondary", iconType: "computer", theme: "navy" },
  { filename: "stream-commerce.svg", title: "Commerce & Computer Application", subtitle: "Accountancy, Business Studies, Economics & CA Foundation", category: "Higher Secondary", iconType: "commerce", theme: "gold" },
  { filename: "stream-humanities.svg", title: "Humanities & Sociology", subtitle: "History, Political Science, Economics, Sociology & Civil Service", category: "Higher Secondary", iconType: "humanities", theme: "slate" },
  { filename: "stream-highschool.svg", title: "High School Section (KBPE)", subtitle: "Classes 8 to 10 • Comprehensive State Curriculum Foundation", category: "Secondary Wing", iconType: "school", theme: "emerald" },

  // Campus Facilities
  { filename: "facility-smart-classrooms.svg", title: "71+ Digital Smart Classrooms", subtitle: "Interactive multimedia touch panels & broadband connectivity", category: "Infrastructure", iconType: "computer", theme: "navy" },
  { filename: "facility-science-labs.svg", title: "Modern Science Laboratories", subtitle: "Dedicated Physics, Chemistry & Biology experimental stations", category: "Infrastructure", iconType: "lab", theme: "navy" },
  { filename: "facility-computer-labs.svg", title: "Central IT & Computer Suites", subtitle: "100+ networked modern terminals & Python coding environments", category: "Infrastructure", iconType: "computer", theme: "navy" },
  { filename: "facility-library.svg", title: "Knowledge Resource Central Library", subtitle: "Extensive collections of reference books, periodicals & digital archives", category: "Infrastructure", iconType: "library", theme: "gold" },
  { filename: "facility-sports.svg", title: "Multi-Sport Athletic Grounds", subtitle: "Full-sized football ground, volleyball courts & athletic track", category: "Infrastructure", iconType: "sports", theme: "emerald" },
  { filename: "facility-auditorium.svg", title: "Panakkad Memorial Auditorium", subtitle: "Multi-purpose assembly, cultural festivals & seminar hall", category: "Infrastructure", iconType: "school", theme: "purple" },

  // News & Events
  { filename: "news-golden-jubilee.svg", title: "Golden Jubilee Year (1976–2026)", subtitle: "Celebrating five decades of educational service par excellence", category: "Milestone", iconType: "school", theme: "gold" },
  { filename: "news-kalolsavam.svg", title: "State Kalolsavam Winners", subtitle: "Commendable accolades in Arabic, Malayalam & literary arts", category: "Arts & Culture", iconType: "arts", theme: "purple" },
  { filename: "news-science-congress.svg", title: "Children's Science Congress", subtitle: "Selected for National Children's Science Fair with distinction", category: "Academics", iconType: "science", theme: "navy" },
  { filename: "news-admissions.svg", title: "Plus One Admissions 2026", subtitle: "HSCAP Single Window admission desk & counseling active", category: "Admissions", iconType: "school", theme: "emerald" },
  { filename: "news-sports-meet.svg", title: "Annual Athletic Championship", subtitle: "District-level gold medals across track & field events", category: "Sports", iconType: "sports", theme: "emerald" },
  { filename: "news-alumni.svg", title: "Global Alumni Homecoming", subtitle: "Over 45,000 alumni across healthcare, civil services & technology", category: "Alumni", iconType: "leader", theme: "slate" },

  // Gallery Items
  { filename: "gallery-campus-1.svg", title: "Golden Jubilee Administrative Wing", subtitle: "Central school pavilion & courtyard", category: "Campus", iconType: "school", theme: "navy" },
  { filename: "gallery-lab-1.svg", title: "Advanced Chemistry & Physics Labs", subtitle: "Hands-on student experimental research", category: "Academics", iconType: "science", theme: "navy" },
  { filename: "gallery-it-1.svg", title: "Networked Computer Suites", subtitle: "Hi-Tech digital literacy lab sessions", category: "Academics", iconType: "computer", theme: "navy" },
  { filename: "gallery-sports-1.svg", title: "Sub-District Football Champions", subtitle: "Annual inter-school championship trophy", category: "Sports", iconType: "sports", theme: "emerald" },
  { filename: "gallery-arts-1.svg", title: "State Kalolsavam Stage Performances", subtitle: "Cultural arts, oppana & folk performances", category: "Arts & Culture", iconType: "arts", theme: "purple" },
  { filename: "gallery-assembly-1.svg", title: "Morning Moral & Ethics Assembly", subtitle: "Instilling discipline, brotherhood & purpose", category: "Events", iconType: "school", theme: "gold" },
  { filename: "gallery-smart-class.svg", title: "Multimedia Smart Learning Pods", subtitle: "Interactive digital classroom instruction", category: "Academics", iconType: "computer", theme: "navy" },
  { filename: "gallery-library-study.svg", title: "Quiet Study & Reference Archives", subtitle: "Comprehensive academic resource library", category: "Campus", iconType: "library", theme: "gold" },
  { filename: "gallery-spc.svg", title: "Student Police Cadet Passing Parade", subtitle: "Disciplined civic awareness unit", category: "Events", iconType: "leader", theme: "navy" },
  { filename: "gallery-nss.svg", title: "NSS Green Campus Afforestation", subtitle: "Community social service & environmental care", category: "Events", iconType: "school", theme: "emerald" },
  { filename: "gallery-arts-fest.svg", title: "Calligraphy & Literature Exhibition", subtitle: "Arabic, Malayalam & English creative displays", category: "Arts & Culture", iconType: "arts", theme: "purple" },
  { filename: "gallery-alumni-meet.svg", title: "Alumni Golden Jubilee Conclave", subtitle: "Over 45,000 proud global ambassadors", category: "Events", iconType: "leader", theme: "slate" },
];

for (const img of imagesToCreate) {
  const content = createSvgImage(img);
  const filePath = path.join(targetDir, img.filename);
  fs.writeFileSync(filePath, content, "utf-8");
  console.log(`Generated: ${img.filename}`);
}

console.log("All dummy images generated successfully!");

