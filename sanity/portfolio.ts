import { cache } from "react";
import { client } from "./client";
import { defaultPortfolio, type Portfolio } from "@/data/portfolio";

type PublishedPortfolio = Partial<Portfolio> & { avatarUpload?: string; resumeUpload?: string };
const published = client.withConfig({ perspective: "published" });

export const getPortfolio = cache(async (): Promise<Portfolio> => {
  try {
    const doc = await published.fetch<PublishedPortfolio | null>(
      `*[_id == "portfolio" && _type == "portfolio"][0]{
        name, role, greeting, introduction, avatarAlt, github, linkedin, email,
        "avatarUpload": avatarImage.asset->url,
        "resumeUpload": resumeFile.asset->url,
        "research": coalesce(research, []),
        "projects": coalesce(projects, [])[]{
          title, slug, description, tech, year, team, github, link, category, role, highlights,
          "image": coalesce(coverImage.asset->url, image)
        },
        "caseImages": {
          "srs": caseImages.srs.asset->url,
          "swimlane": caseImages.swimlane.asset->url,
          "dfd": caseImages.dfd.asset->url,
          "erd": caseImages.erd.asset->url
        },
        caseStudy
      }`,
      {},
      { next: { revalidate: 60 } },
    );
    if (!doc) return defaultPortfolio;

    return {
      name: doc.name || defaultPortfolio.name,
      role: doc.role || defaultPortfolio.role,
      greeting: doc.greeting || defaultPortfolio.greeting,
      introduction: doc.introduction || defaultPortfolio.introduction,
      avatar: doc.avatarUpload || defaultPortfolio.avatar,
      avatarAlt: doc.avatarAlt || defaultPortfolio.avatarAlt,
      resume: doc.resumeUpload || defaultPortfolio.resume,
      github: doc.github || "",
      linkedin: doc.linkedin || "",
      email: doc.email || "",
      projects: (doc.projects || []).filter((project) => project.slug && project.title).map((project) => ({
        ...project,
        tech: project.tech || [],
        highlights: project.highlights || [],
      })),
      research: doc.research || [],
      caseImages: {
        srs: doc.caseImages?.srs || defaultPortfolio.caseImages.srs,
        swimlane: doc.caseImages?.swimlane || defaultPortfolio.caseImages.swimlane,
        dfd: doc.caseImages?.dfd || defaultPortfolio.caseImages.dfd,
        erd: doc.caseImages?.erd || defaultPortfolio.caseImages.erd,
      },
      caseStudy: {
        vi: { ...defaultPortfolio.caseStudy.vi, ...doc.caseStudy?.vi },
        en: { ...defaultPortfolio.caseStudy.en, ...doc.caseStudy?.en },
      },
    };
  } catch (error) {
    console.error("Could not load published portfolio content", error);
    return defaultPortfolio;
  }
});
