export const siteConfig = {
  name: "Neha Bera",
  role: "ASP.NET Full Stack Developer",
  email: "beraneha141@gmail.com",
  phone: "+91 63553 30051",
  location: "Ahmedabad, India",
  linkedin: "https://www.linkedin.com/in/neha-bera-465b2b303",
  github: "https://github.com/nehabera12",
  url: "https://neha-bera-portfolio.vercel.app",
  summary:
    "Aspiring full stack web developer passionate about leveraging .NET technologies to build robust, user-friendly web applications - from responsive front ends to secure, database-driven back ends.",
  contactTagline:
    "Open to full-time roles and freelance ASP.NET / .NET Core projects. Reach out any time.",
};

export const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const aboutFacts = [
  { label: "Location", value: "Ahmedabad, India" },
  { label: "Languages", value: "English, Hindi, Gujarati" },
  { label: "Interests", value: "Badminton, Handball, Basketball, Travel" },
];

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Frameworks",
    skills: ["C#", "ASP.NET", ".NET Core", "JavaScript", "jQuery"],
  },
  {
    title: "Frontend",
    skills: ["HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Data & APIs",
    skills: ["SQL Server", "MongoDB", "Entity Framework", "REST APIs", "Postman"],
  },
  {
    title: "Tools & Practices",
    skills: ["Git & GitHub", "API Integration", "UI Design Patterns"],
  },
];

export type ExperienceEntry = {
  period: string;
  location: string;
  role: string;
  company: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    period: "June 2023 – Present",
    location: "Ahmedabad, India",
    role: ".NET Developer",
    company: "X-mx Infosoft",
    bullets: [
      "Build and maintain ASP.NET / .NET Core web applications end-to-end, from API to UI.",
      "Developed the Shree Siddhivinayak Devsthan website with a responsive UI and devotional content management.",
      "Built HR Mangtaa, a human resource management system covering employee records, attendance, payroll and leave management.",
      "Implemented secure authentication, role-based access and SQL Server integration for reliable data workflows.",
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  url: string;
};

export const projects: Project[] = [
  {
    name: "Shree Siddhivinayak Devsthan",
    description:
      "Temple website with a responsive UI, event listings and devotional content, built to improve visitor engagement and accessibility.",
    tags: ["ASP.NET", "HTML/CSS", "Bootstrap"],
    image: "/shree-siddhivinayak-devsthan-website-screenshot.png",
    imageAlt: "Screenshot of the Shree Siddhivinayak Devsthan website",
    url: "https://siddhivinayakdevsthan.org/",
  },
  {
    name: "HR Mangtaa",
    description:
      "Web-based HR management system streamlining employee records, attendance, payroll and leave management with role-based access.",
    tags: [".NET", "SQL Server", "JavaScript"],
    image: "/hr-mangtaa-hrms-screenshot.png",
    imageAlt: "Screenshot of the HR Mangtaa human resource management system",
    url: "https://app.hrmangtaa.com/mangtaa/Home/",
  },
];

export type EducationEntry = {
  period: string;
  degree: string;
  school: string;
};

export const education: EducationEntry[] = [
  {
    period: "2023 – 2024",
    degree: "BCA",
    school: "M.M. Ghodasara Mahila Arts & Comm. College, Junagadh",
  },
  {
    period: "2020 – 2021",
    degree: "HSC",
    school: "Smt R. J. Kaneriya Girl's High School",
  },
];
