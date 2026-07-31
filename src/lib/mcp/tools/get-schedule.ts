import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import {
  days,
  times,
  gradesByStage,
  freeScheduleData,
  subscriptionScheduleData,
  subscription10ScheduleData,
  ZOOM_LINK,
  type ScheduleData,
} from "../../../data/academy";

const trackData: Record<string, ScheduleData> = {
  free: freeScheduleData,
  subscription_5: subscriptionScheduleData,
  subscription_10: subscription10ScheduleData,
};

export default defineTool({
  name: "get_schedule",
  title: "Get class schedule",
  description:
    "Get the weekly class schedule (Saturday–Thursday, 4 PM–9 PM Cairo time) for a stage and grade. Tracks: free (المجموعات المجانية), subscription_5 (اشتراك 5 طلاب), subscription_10 (اشتراك 10 طلاب).",
  inputSchema: {
    stage: z.string().describe("المرحلة: الابتدائية | الإعدادية | الثانوية"),
    grade: z.string().describe("الصف، مثل: الصف الأول"),
    track: z.string().describe("free | subscription_5 | subscription_10"),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ stage, grade, track }) => {
    const data = trackData[track];
    if (!data) {
      return {
        content: [
          { type: "text" as const, text: "Unknown track. Use free, subscription_5 or subscription_10." },
        ],
        isError: true,
      };
    }
    if (!gradesByStage[stage]?.includes(grade)) {
      return {
        content: [
          {
            type: "text" as const,
            text: `Unknown stage/grade. Available: ${JSON.stringify(gradesByStage)}`,
          },
        ],
        isError: true,
      };
    }
    const grid = data[`${stage}|${grade}`];
    if (!grid) {
      return {
        content: [{ type: "text" as const, text: "لا يوجد جدول منشور لهذا الصف في هذا المسار." }],
        structuredContent: { stage, grade, track, sessions: [] },
      };
    }
    const sessions = days.flatMap((day) =>
      Object.entries(grid[day] ?? {}).map(([slot, subject]) => ({
        day,
        time: times[Number(slot)],
        subject,
      })),
    );
    return {
      content: [
        { type: "text" as const, text: JSON.stringify({ stage, grade, track, sessions }, null, 2) },
      ],
      structuredContent: {
        stage,
        grade,
        track,
        sessions,
        zoomLink: track === "free" ? ZOOM_LINK : undefined,
      },
    };
  },
});
