import { describe, expect, it } from "vitest";
import { gradesByStage, stages, subscriptionScheduleData } from "../data/academy";

describe("academy data", () => {
  it("includes the kindergarten stage and its paid schedule entries", () => {
    expect(stages).toContain("رياض الأطفال");
    expect(gradesByStage["رياض الأطفال"]).toEqual(["تمهيدي 1", "تمهيدي 2", "Kg1", "Kg2"]);

    const kindergartenSchedule = subscriptionScheduleData["رياض الأطفال|تمهيدي 1"];
    expect(kindergartenSchedule).toBeDefined();
    expect(kindergartenSchedule?.["السبت"]?.[2]).toBe("تمهيدي 1");
  });
});
