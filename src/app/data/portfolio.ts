/**
 * PORTFOLIO DATA
 * --------------
 * Edit this file to update any text, skills, projects, education,
 * or contact information shown on the website.
 */

import tinyTalksImg from "../../assets/tinytalks.jpg";
import xraySchedulingImg from "../../assets/xray-scheduling.jpg";

export type SkillIconKey = "code" | "database" | "layers" | "film";

export interface SkillCategory {
  title: string;
  icon: SkillIconKey;
  items: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  /** Leave empty ("") if you do not have a screenshot URL yet. */
  image?: string;
  /** Optional label shown on the card (e.g., "Final Year Project"). */
  badge?: string;
}

export interface ActivityItem {
  role: string;
  organization: string;
}

export const SITE_INFO = {
  brandName: "Nurainatasyah",
  footerTagline: "Creating meaningful digital experiences ✨",
  copyright: "© 2026 Nurainatasyah Binti Badrol. Made with love and lots of coffee ☕",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const HERO_DATA = {
  name: "Nurainatasyah Binti Badrol",
  role: "Multimedia Computing Student",
  summary:
    "Passionate in software development, web development, and UI/UX design with a strong interest in creating meaningful digital experiences.",
  profileImage:
    "https://r2.fivemanage.com/akhIrCmcgT65A6d5uYuPy/passportpicture.jpeg",
  ctaLabel: "View My Projects",
  badges: [
    "💻 Software Developer",
    "🌐 Web Developer",
    "📱 Application Developer",
    "🎨 UI/UX Designer",
    "🎮 Game & AR Development",
    "✨ 3D Modelling",
  ],
};

export const ABOUT_DATA = {
  heading: "About Me",
  description:
    "Hi, I’m Nurainatasyah, a Multimedia Computing fresh graduate passionate about software development, web development, and UI/UX design. With hands-on experience from my internship as a Software Developer, I enjoy building meaningful, user-friendly digital solutions while continuously sharpening my technical skills. I am currently seeking a full-time or entry-level opportunity and will be available to start on 18 January 2026 upon completing my internship 💡",
  highlights: [
    { label: "Fast Learner", icon: "award" as const },
    { label: "Team Player", icon: "users" as const },
    { label: "Adaptable", icon: "code" as const },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "code",
    items: ["HTML", "JavaScript", "CSS", "UI/UX", "Flutter"],
  },
  {
    title: "Backend",
    icon: "database",
    items: ["Java", "C#", "PHP"],
  },
  {
    title: "Database",
    icon: "database",
    items: ["MySQL", "PgAdmin"],
  },
  {
    title: "Frameworks",
    icon: "layers",
    items: ["Laravel"],
  },
  {
    title: "Others",
    icon: "film",
    items: ["Blender", "Unity", "CapCut", "DaVinci Resolve", "Figma", "Canva"],
  },
];

export const CLASS_PROJECTS: ProjectItem[] = [
  {
    title: "Hoppy Health Adventure",
    description:
      "Game Development – An interactive game designed to help children compare good lifestyle and bad lifestyle.",
    tags: ["Mobile App", "UI/UX", "Educational"],
    image:
      "https://r2.fivemanage.com/akhIrCmcgT65A6d5uYuPy/hoppyhealthadventure.png",
  },
  {
    title: "AR Stationary Shop App",
    description:
      "An augmented reality mobile application that allows users to visualize stationary items in their space before purchasing.",
    tags: ["AR", "3D", "Blender", "Mobile App", "Unity"],
    image:
      "https://r2.fivemanage.com/akhIrCmcgT65A6d5uYuPy/ARstationARyShop.png",
  },
  {
    title: "Tiny English Explorer",
    description:
      "A learning application focused on helping young children develop English language skills through interactive stories and games.",
    tags: ["Mobile App", "Educational", "UI/UX"],
    image:
      "https://r2.fivemanage.com/akhIrCmcgT65A6d5uYuPy/TinyEnglishExplorer.png",
  },
  {
    title: "Drive4U",
    description:
      "A transportation mobile application connecting drivers and passengers for convenient and safe ride-sharing experiences.",
    tags: ["Mobile App", "UI/UX", "Flutter"],
    image:
      "https://r2.fivemanage.com/akhIrCmcgT65A6d5uYuPy/drive4u.png",
  },
  {
    title: "Bobo The Bunny",
    description:
      "A creative 3D animation project showcasing modeling, texturing, and rendering skills using Blender.",
    tags: ["3D Animation", "Blender", "Design"],
    image:
      "https://r2.fivemanage.com/akhIrCmcgT65A6d5uYuPy/bobothebunny.png",
  },
  {
    title: "My Sport",
    description: "E-Commerce website in web development class project",
    tags: ["Web Development", "UI/UX", "HTML"],
    image:
      "https://r2.fivemanage.com/akhIrCmcgT65A6d5uYuPy/mysportecommerce.png",
  },
];

// Edit these two entries with your actual Final Year Project & Internship Project details.
export const MAJOR_PROJECTS: ProjectItem[] = [
  {
    badge: "Final Year Project",
    title: "TinyTalks",
    description:
      "TinyTalks is developed for children with speech delays to learn everyday words and daily routines, featuring interactive exercises where they listen to sounds and choose the matching graphics.",
    tags: ["Final Year Project", "Educational App", "Interactive Audio", "UI/UX"],
    image: tinyTalksImg,
  },
  {
    badge: "Internship Project",
    title: "X-Ray Scheduling and Modalities Module",
    description:
      "A web-based radiology management module featuring role-based access control, modality and clinic tracking with multi-criteria filtering, and an interactive appointment scheduling calendar with priority indicators.",
    tags: ["Internship", "Web Development", "Scheduling", "UI/UX"],
    image: xraySchedulingImg,
  },
];

export const EDUCATION_DATA = {
  heading: "Education",
  subtitle: "Academic Background 📚",
  degree: "Bachelor of Computer Science",
  major: "Multimedia Computing",
  institution: "Universiti Tun Hussein Onn Malaysia (UTHM)",
  achievements: [
    { label: "CGPA: 3.38", icon: "award" as const },
    { label: "Dean Award", icon: "star" as const },
  ],
};

export const ACTIVITIES_DATA = {
  heading: "Co-curricular",
  subtitle: "Leadership & Involvement 🌟",
  items: [
    {
      role: "Vice Secretary",
      organization: "Brass Band Club",
    },
    {
      role: "Event Facilitator",
      organization: "Various Campus Events",
    },
  ] satisfies ActivityItem[],
};

export const CONTACT_DATA = {
  heading: "Get In Touch",
  intro:
    "Open to internship opportunities in software development, IT, and game development. I really open to gained knowledge in your company💌",
  email: "nurainatasyahbadrol@gmail.com",
  phone: "+60 16-5798517",
  phoneHref: "tel:+60165798517",
  location: "Seremban, Negeri Sembilan, Malaysia 🇲🇾",
};
