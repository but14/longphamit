import { defineArrayMember, defineField, defineType } from "sanity";
import { defaultPortfolio } from "@/data/portfolio";

const languages = [
  { name: "vi", title: "Tiếng Việt" },
  { name: "en", title: "English" },
];

function localized(name: string, title: string, multiline = false) {
  return defineField({
    name,
    title,
    type: "object",
    validation: (rule) => rule.required(),
    fields: languages.map((language) => multiline
      ? defineField({ ...language, type: "text", rows: 4, validation: (rule) => rule.required() })
      : defineField({ ...language, type: "string", validation: (rule) => rule.required() })),
  });
}

function webLink(name: string, title: string) {
  return defineField({ name, title, type: "url", validation: (rule) => rule.uri({ scheme: ["https", "http"] }) });
}

function lines(name: string, title: string) {
  return defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string" })] });
}

const project = defineArrayMember({
  name: "project",
  title: "Dự án",
  type: "object",
  fields: [
    localized("title", "Tên dự án"),
    defineField({
      name: "slug",
      title: "Đường dẫn dự án",
      type: "string",
      description: "Dùng chữ thường, số và dấu gạch ngang. Giữ nguyên để liên kết cũ tiếp tục hoạt động.",
      validation: (rule) => rule.required().regex(/^[a-z0-9_]+(?:-[a-z0-9_]+)*$/),
    }),
    localized("description", "Mô tả", true),
    localized("role", "Vai trò"),
    localized("team", "Nhóm thực hiện"),
    defineField({ name: "category", title: "Danh mục", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "year", title: "Thời gian", type: "string", validation: (rule) => rule.required() }),
    lines("tech", "Công nghệ"),
    defineField({
      name: "highlights",
      title: "Điểm nổi bật",
      type: "array",
      of: [defineArrayMember({
        type: "object",
        fields: languages.map((language) => defineField({ ...language, type: "text", rows: 2, validation: (rule) => rule.required() })),
        preview: { select: { title: "vi", subtitle: "en" } },
      })],
    }),
    defineField({ name: "coverImage", title: "Tải ảnh dự án", type: "image", options: { hotspot: true } }),
    defineField({ name: "image", title: "Ảnh hiện có trong mã nguồn", type: "string", readOnly: true, hidden: ({ value }) => !value }),
    webLink("github", "GitHub"),
    webLink("link", "Website dự án"),
  ],
  preview: { select: { title: "title.vi", subtitle: "category", media: "coverImage" } },
});

const caseFields = [
  ["title", "Tên dự án"], ["feature", "Tính năng"], ["role", "Vai trò"],
  ["duration", "Thời gian"], ["team", "Nhóm thực hiện"], ["tech", "Công nghệ"],
  ["contextTitle", "Tiêu đề bối cảnh"], ["solutionTitle", "Tiêu đề giải pháp"],
  ["resultsTitle", "Tiêu đề kết quả"],
].map(([name, title]) => defineField({ name, title, type: "string", validation: (rule) => rule.required() }));

export const portfolioSchema = defineType({
  name: "portfolio",
  title: "Nội dung portfolio",
  type: "document",
  groups: [
    { name: "profile", title: "Hồ sơ", default: true },
    { name: "home", title: "Trang chủ" },
    { name: "projects", title: "Dự án" },
    { name: "caseStudy", title: "Case study" },
  ],
  initialValue: {
    name: defaultPortfolio.name,
    role: defaultPortfolio.role,
    avatarAlt: defaultPortfolio.avatarAlt,
    github: defaultPortfolio.github,
    linkedin: defaultPortfolio.linkedin,
    email: defaultPortfolio.email,
    greeting: defaultPortfolio.greeting,
    introduction: defaultPortfolio.introduction,
    research: defaultPortfolio.research.map((item, index) => ({ ...item, _type: "object", _key: `research-${index}` })),
    projects: defaultPortfolio.projects.map(({ github, link, highlights, ...item }) => ({
      ...item,
      ...(github && { github }),
      ...(link && { link }),
      _type: "project",
      _key: item.slug,
      highlights: highlights.map((highlight, index) => ({ ...highlight, _type: "object", _key: `highlight-${index}` })),
    })),
    caseStudy: defaultPortfolio.caseStudy,
  },
  fields: [
    { ...localized("name", "Tên hiển thị"), group: "profile" },
    { ...localized("role", "Chức danh"), group: "profile" },
    defineField({ name: "avatarImage", title: "Ảnh đại diện", type: "image", group: "profile" }),
    { ...localized("avatarAlt", "Mô tả ảnh đại diện"), group: "profile" },
    defineField({ name: "resumeFile", title: "CV (PDF)", type: "file", options: { accept: "application/pdf" }, group: "profile" }),
    { ...webLink("github", "GitHub"), group: "profile" },
    { ...webLink("linkedin", "LinkedIn"), group: "profile" },
    defineField({ name: "email", title: "Email liên hệ", type: "email", group: "profile" }),
    { ...localized("greeting", "Lời chào"), group: "home" },
    { ...localized("introduction", "Giới thiệu"), group: "home" },
    defineField({
      name: "research", title: "Nghiên cứu", type: "array", group: "home",
      of: [defineArrayMember({
        type: "object",
        fields: [
          localized("title", "Tên nghiên cứu"),
          localized("venue", "Nơi công bố"),
          defineField({ name: "year", title: "Năm", type: "number", validation: (rule) => rule.integer() }),
          { ...webLink("link", "Liên kết"), validation: (rule) => rule.required().uri({ scheme: ["http", "https"] }) },
        ],
        preview: { select: { title: "title.vi", subtitle: "venue.vi" } },
      })],
    }),
    defineField({
      name: "projects", title: "Danh sách dự án", type: "array", group: "projects", of: [project],
      description: "Kéo để đổi thứ tự. Trang chủ hiển thị tối đa bốn dự án đầu tiên.",
      validation: (rule) => rule.custom((items) => {
        const slugs = (items || []).map((item) => (item as { slug?: string }).slug).filter(Boolean);
        return new Set(slugs).size === slugs.length || "Đường dẫn dự án phải khác nhau.";
      }),
    }),
    defineField({
      name: "caseImages", title: "Ảnh sơ đồ case study", type: "object", group: "caseStudy",
      fields: [
        defineField({ name: "srs", title: "SRS", type: "image" }),
        defineField({ name: "swimlane", title: "Swimlane", type: "image" }),
        defineField({ name: "dfd", title: "DFD", type: "image" }),
        defineField({ name: "erd", title: "ERD", type: "image" }),
      ],
    }),
    defineField({
      name: "caseStudy", title: "Case study IOffice", type: "object", group: "caseStudy",
      fields: languages.map((language) => defineField({
        ...language, type: "object",
        fields: [
          ...caseFields,
          ...[["overview", "Tổng quan"], ["contextDesc", "Bối cảnh"], ["solutionDesc", "Giải pháp"]]
            .map(([name, title]) => defineField({ name, title, type: "text", rows: 4, validation: (rule) => rule.required() })),
          lines("resultsBullets", "Kết quả"),
          defineField({
            name: "bullets", title: "Ghi chú sơ đồ", type: "object",
            fields: [lines("srs", "SRS"), lines("swimlane", "Swimlane"), lines("dfd", "DFD"), lines("erd", "ERD")],
          }),
        ],
      })),
    }),
  ],
  preview: { prepare: () => ({ title: "Nội dung portfolio" }) },
});
