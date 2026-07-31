import { defineTool } from "@lovable.dev/mcp-js";
import { contactInfo } from "../../../data/academy";

export default defineTool({
  name: "get_contact_info",
  title: "Get contact info",
  description:
    "Get public contact details for Emtiaz Academy: phone, WhatsApp link, email, manager name and phone, and working hours.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text" as const, text: JSON.stringify(contactInfo, null, 2) }],
    structuredContent: contactInfo,
  }),
});
