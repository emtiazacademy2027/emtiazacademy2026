import { defineTool } from "@lovable.dev/mcp-js";
import { courses } from "../../../data/academy";

export default defineTool({
  name: "list_courses",
  title: "List courses",
  description:
    "List the subjects/courses taught at Emtiaz Academy (امتياز أكاديمي) with a short Arabic description of each.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text" as const, text: JSON.stringify(courses, null, 2) }],
    structuredContent: { courses },
  }),
});
