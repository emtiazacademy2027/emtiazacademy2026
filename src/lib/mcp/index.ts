import { defineMcp } from "@lovable.dev/mcp-js";
import listStagesTool from "./tools/list-stages";
import listCoursesTool from "./tools/list-courses";
import getScheduleTool from "./tools/get-schedule";
import getContactInfoTool from "./tools/get-contact-info";

export default defineMcp({
  name: "emtiaz-academy-mcp",
  title: "امتياز أكاديمي MCP",
  version: "0.1.0",
  instructions:
    "Public tools for Emtiaz Academy (امتياز أكاديمي), an Egyptian online academy. Use `list_stages_and_grades` to discover valid stage/grade values and class times, `list_courses` for the subjects taught, `get_schedule` for a grade's weekly timetable (free or subscription tracks, Cairo time), and `get_contact_info` for phone/WhatsApp/email details. All data is public site content.",
  tools: [listStagesTool, listCoursesTool, getScheduleTool, getContactInfoTool],
});
