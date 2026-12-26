import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemas";
import { dataset, projectId } from "./sanity/env";

export default defineConfig({
  name: "default",
  title: "Quản trị Portfolio Long",
  basePath: "/admin",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) => S.list().title("Quản trị nội dung").items([
        S.listItem().id("portfolio").title("Hồ sơ, trang chủ và dự án").child(
          S.document().schemaType("portfolio").documentId("portfolio").initialValueTemplate("portfolio").title("Nội dung portfolio"),
        ),
        S.documentTypeListItem("post").title("Bài viết blog"),
      ]),
    }),
  ],
  schema: { types: schemaTypes },
  document: {
    newDocumentOptions: (options) => options.filter((option) => option.templateId !== "portfolio"),
    actions: (actions, context) => context.schemaType === "portfolio"
      ? actions.filter(({ action }) => action === "publish" || action === "discardChanges" || action === "restore")
      : actions,
  },
});
