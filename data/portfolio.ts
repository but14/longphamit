import profile from "./profile.json";
import projects from "./projects.json";
import { defaultCaseStudy } from "./caseStudy";
import { slugify } from "@/utils/slugify";

export type Localized = { vi: string; en: string };
export type PortfolioProject = (typeof projects)[number] & { slug: string };
export type CaseStudy = typeof defaultCaseStudy;

export const defaultPortfolio = {
  name: profile.name,
  role: profile.role,
  avatar: profile.avatar.url,
  avatarAlt: profile.avatar.alt,
  resume: "/files/CV_PhamNguyenHoangLong.pdf",
  github: profile.contacts.github,
  linkedin: profile.contacts.linkedin,
  email: profile.contacts.email,
  greeting: { vi: "Xin chào, mình là Long!", en: "Hi, I’m Long!" },
  introduction: {
    vi: "Mình là Software Engineer và Business Analyst. Mình phát triển ứng dụng full-stack, phân tích quy trình nghiệp vụ và triển khai hệ thống ERP.\n\nMình làm việc với .NET, Next.js và Flutter, đồng thời tích hợp các hệ thống nội bộ với SAP S/4HANA và Microsoft 365.",
    en: "I’m a software engineer and business analyst. I build full-stack applications, analyze business workflows, and help deliver ERP systems.\n\nI work with .NET, Next.js, and Flutter, and integrate enterprise systems with SAP S/4HANA and Microsoft 365.",
  },
  research: profile.research,
  projects: projects.map((project) => ({ ...project, slug: slugify(project.title.en) })),
  caseStudy: defaultCaseStudy,
  caseImages: { srs: "/images/projects/srs.png", swimlane: "/images/projects/swimlane.png", dfd: "/images/projects/dfd.png", erd: "/images/projects/erd.png" },
};

export type Portfolio = typeof defaultPortfolio;
