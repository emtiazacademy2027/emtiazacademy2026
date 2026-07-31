import { defineTool } from "@lovable.dev/mcp-js";
import { gradesByStage, stages, times, days } from "../../../data/academy";

export default defineTool({
  name: "list_stages_and_grades",
  title: "List stages and grades",
  description:
    "List the educational stages and grades offered by the academy, plus the weekly days and class time slots.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const payload = { stages: [...stages], gradesByStage, days, times };
    return {
      content: [{ type: "text" as const, text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload,
    };
  },
});
