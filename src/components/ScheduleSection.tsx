import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Video, Download } from "lucide-react";
import html2canvas from "html2canvas";

import {
  stages,
  gradesByStage,
  days,
  times,
  freeScheduleData,
  subscriptionScheduleData,
  subscription10ScheduleData,
  academicYear,
  NOTE_SUB_5,
  NOTE_SUB_10_PRIMARY,
  NOTE_SUB_10_PREP,
  NOTE_FREE,
  BOOKING_PHONES,
  contactInfo,
  type ScheduleData,
} from "@/data/academy";
import { findTeacher, type Teacher } from "@/lib/teacher-directory";

const LESSON_DURATION_MINUTES = 40;

// دالة تحويل نص الوقت (توقيت 12 ساعة) إلى دقائق من بداية اليوم
const parseTimeToMinutes = (timeStr: string): number | null => {
  if (!timeStr) return null;

  // تنظيف النص والبحث عن الأرقام و AM/PM أو م/ص
  const cleanStr = timeStr.trim().toUpperCase();
  const match = cleanStr.match(/(\d+)(?::(\d+))?\s*(AM|PM|ص|م)?/i);

  if (!match) return null;

  let hours = parseInt(match[1], 10);
  const minutes = match[2] ? parseInt(match[2], 10) : 0;
  const modifier = match[3];

  if (modifier) {
    if ((modifier === "PM" || modifier === "م") && hours < 12) {
      hours += 12;
    }
    if ((modifier === "AM" || modifier === "ص") && hours === 12) {
      hours = 0;
    }
  } else {
    // لو لم يكتب ص/م وكان الرقم أصغر من 8 نعتبره مساءً (مثال: 4 تعني 4 عصراً/مساءً = 16)
    if (hours < 8) hours += 12;
  }

  return hours * 60 + minutes;
};

const isLiveNow = (day: string, timeIndex: number, now: Date) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Cairo",
  }).formatToParts(now);

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value;

  const weekdayMap: Record<string, string> = {
    Saturday: "السبت",
    Sunday: "الأحد",
    Monday: "الاثنين",
    Tuesday: "الثلاثاء",
    Wednesday: "الأربعاء",
    Thursday: "الخميس",
    Friday: "الجمعة",
  };

  const currentMinutes = Number(part("hour")) * 60 + Number(part("minute"));
  const todayName = weekdayMap[part("weekday") || ""] || "";

  // فحص هل اليوم هو نفس اليوم المطلوب
  if (todayName !== day) return false;

  // حساب وقت الحصة بالدقائق
  const timeString = times[timeIndex];
  let startsAtMinutes = parseTimeToMinutes(timeString);

  // افتراضي لو تعذر القراءة: الحصص تبدأ من الساعة 4 مساءً (16:00)
  if (startsAtMinutes === null) {
    startsAtMinutes = (timeIndex + 16) * 60;
  }

  return (
    currentMinutes >= startsAtMinutes &&
    currentMinutes < startsAtMinutes + LESSON_DURATION_MINUTES
  );
};

type Grid = Record<string, Record<number, string>>;

const hasData = (grid: Grid) =>
  Object.values(grid || {}).some((row) => Object.keys(row).length > 0);

const ScheduleTable = ({
  grid,
  showLive,
  stage,
  grade,
  teachers,
  now,
}: {
  grid: Grid;
  showLive: boolean;
  stage: string;
  grade: string;
  teachers: Teacher[];
  now: Date;
}) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[700px] border-collapse">
      <thead>
        <tr>
          <th className="p-3 text-sm font-bold text-foreground bg-card border border-border">
            اليوم / الساعة
          </th>
          {times.map((t) => (
            <th
              key={t}
              className="p-3 text-sm font-bold text-foreground bg-card border border-border"
            >
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {days.map((day) => (
          <tr key={day}>
            <td className="p-3 text-sm font-bold text-foreground bg-card/80 border border-border text-center whitespace-nowrap">
              {day}
            </td>
            {times.map((_, ti) => {
              const subject = grid[day]?.[ti] || null;
              const teacher = subject
                ? findTeacher(teachers, stage, grade, subject)
                : undefined;
              const live = showLive && subject ? isLiveNow(day, ti, now) : false;

              // قراءة رابط الزوم من المعلم أو من الرابط المتاح
              const zoomUrl = teacher?.zoomUrl || "";
              
              // التفعيل يربط مباشرة بالحصة المباشرة
              const canJoin = live;

              return (
                <td
                  key={ti}
                  className="p-2 border border-border text-center align-top"
                >
                  {subject && (
                    <div
                      className={`rounded-lg p-2 text-xs font-semibold transition-all ${
                        live
                          ? "bg-green-500/20 border-2 border-green-500 shadow-[0_0_12px_rgba(34,197,94,0.5)] animate-pulse"
                          : "bg-card"
                      }`}
                    >
                      <div
                        className={
                          live ? "text-green-400 font-extrabold" : "text-foreground"
                        }
                      >
                        {subject}
                      </div>
                      {showLive && (
                        <>
                          <div className="mt-1 text-[10px] text-muted-foreground">
                            {teacher
                              ? `المعلم: ${teacher.name}`
                              : "سيتم تحديد المعلم قريباً"}
                          </div>

                          <div className="my-1.5 flex items-center justify-center gap-1.5">
                            <span
                              className={`inline-block w-3 h-3 rounded-full transition-all ${
                                live
                                  ? "bg-green-500 shadow-[0_0_8px_#22c55e]"
                                  : "bg-red-500"
                              }`}
                            />
                            <span
                              className={`text-[10px] font-bold ${
                                live ? "text-green-400" : "text-muted-foreground"
                              }`}
                            >
                              {live ? "جارٍ الآن" : "غير متاح"}
                            </span>
                          </div>

                          {canJoin ? (
                            <a
                              href={zoomUrl || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 block mx-auto text-[10px] px-2 py-1 rounded bg-green-600 hover:bg-green-500 text-white font-bold shadow-lg transition-transform hover:scale-105"
                            >
                              <Video className="h-3 w-3 inline ml-1" />
                              انضمام الآن
                            </a>
                          ) : (
                            <button
                              type="button"
                              disabled
                              className="mt-1 mx-auto text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                            >
                              <Video className="h-3 w-3 inline ml-1" />
                              انضمام
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ScheduleSection = () => {
  const [activeTab, setActiveTab] = useState<"free" | "subscription">("free");
  const [stage, setStage] = useState<string>("");
  const [grade, setGrade] = useState<string>("");
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [now, setNow] = useState(() => new Date());
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const loadTeachers = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}teachers.json?updated=${Date.now()}`,
          { cache: "no-store" }
        );
        if (!response.ok) throw new Error("Teacher data could not be loaded");
        const data: unknown = await response.json();
        if (active && Array.isArray(data)) setTeachers(data as Teacher[]);
      } catch {
        if (active) setTeachers([]);
      }
    };
    loadTeachers();
    const refreshId = window.setInterval(loadTeachers, 5 * 60 * 1000);
    return () => {
      active = false;
      window.clearInterval(refreshId);
    };
  }, []);

  // تحديث الساعة كل ثوانٍ معدودة لفحص الحصة في وقتها الدقيق
  useEffect(() => {
    const clockId = window.setInterval(() => setNow(new Date()), 5 * 1000);
    return () => window.clearInterval(clockId);
  }, []);

  const handleDownload = useCallback(async () => {
    if (!tableRef.current) return;
    const el = tableRef.current;
    const canvas = await html2canvas(el, {
      backgroundColor: "#1a1a2e",
      scale: 2,
      useCORS: true,
    });
    const link = document.createElement("a");
    link.download = `جدول_${stage}_${grade}_${
      activeTab === "free" ? "مجاني" : "اشتراك"
    }.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, [stage, grade, activeTab]);

  const scheduleKey = `${stage}|${grade}`;
  const isPrep = stage === "الإعدادية";
  const freeGrid: Grid = (freeScheduleData as ScheduleData)[scheduleKey] || {};
  const grid5: Grid = (subscriptionScheduleData as ScheduleData)[scheduleKey] || {};
  const grid10: Grid = (subscription10ScheduleData as ScheduleData)[scheduleKey] || {};

  const nothingAvailable =
    activeTab === "free"
      ? !hasData(freeGrid)
      : !hasData(grid5) && !hasData(grid10);

  return (
    <section id="schedule" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            الجداول
          </h2>
          <div className="w-20 h-1 gold-gradient mx-auto rounded-full" />
          <p className="mt-3 text-sm text-muted-foreground">
            العام الدراسي {academicYear}
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {(["free", "subscription"] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setActiveTab(t);
                setStage("");
                setGrade("");
              }}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                activeTab === t
                  ? "gold-gradient text-accent-foreground shadow-lg"
                  : "bg-card border border-border text-foreground hover:border-accent/50"
              }`}
            >
              {t === "free" ? "الجداول المجانية" : "جداول الاشتراك"}
            </button>
          ))}
        </div>

        {/* Stage Selection */}
        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          {stages.map((s) => (
            <button
              key={s}
              onClick={() => {
                setStage(s);
                setGrade("");
              }}
              className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                stage === s
                  ? "navy-gradient text-primary-foreground shadow-md"
                  : "bg-card border border-border text-foreground hover:border-accent/50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Grade Selection */}
        {stage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center gap-2 mb-8 flex-wrap"
          >
            {gradesByStage[stage].map((g) => (
              <button
                key={g}
                onClick={() => setGrade(g)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  grade === g
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-card border border-border text-foreground hover:border-accent/50"
                }`}
              >
                {g}
              </button>
            ))}
          </motion.div>
        )}

        {/* Schedule Grid */}
        {grade && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {nothingAvailable ? (
              <p className="text-center text-muted-foreground py-10">
                لا يوجد {activeTab === "free" ? "جدول مجاني" : "جدول اشتراك"} متاح
                لهذا الصف حاليًا.
              </p>
            ) : (
              <>
                <div
                  ref={tableRef}
                  className="p-4 rounded-xl space-y-8"
                  style={{ backgroundColor: "#1a1a2e" }}
                >
                  {/* Header for downloaded image */}
                  <div className="text-center">
                    <h3 className="text-xl font-extrabold text-white">
                      امتياز أكاديمي
                    </h3>
                    <p className="text-xs text-white/70">
                      Emtiaz academy ({academicYear})
                    </p>
                    <p className="text-sm text-white/70">
                      مدير الأكاديمية: أ/ عاطف قطامش
                    </p>
                    <p className="text-sm text-white/70" dir="ltr">
                      +201060565678
                    </p>
                    <p className="text-xs text-accent mt-1 font-bold">
                      {stage} - {grade} (
                      {activeTab === "free"
                        ? "الجدول المجاني"
                        : "جداول الاشتراك"}
                      )
                    </p>
                  </div>

                  {activeTab === "free" ? (
                    <div>
                      <div className="mb-3 flex items-center gap-2 justify-center flex-wrap">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold gold-gradient text-accent-foreground">
                          مجاني
                        </span>
                        <span className="text-sm text-white/70">
                          🟢 البث مباشر الآن &nbsp; 🔴 غير متاح حاليًا
                        </span>
                      </div>
                      <ScheduleTable
                        grid={freeGrid}
                        showLive
                        stage={stage}
                        grade={grade}
                        teachers={teachers}
                        now={now}
                      />
                      <p className="mt-3 text-center text-xs text-white/70">
                        {NOTE_FREE}
                      </p>
                      <p className="mt-1 text-center text-xs text-white/70">
                        للاستعلام عن الاشتراك المدفوع:{" "}
                        <span dir="ltr">{BOOKING_PHONES.join(" - ")}</span>
                      </p>
                    </div>
                  ) : (
                    <>
                      {hasData(grid5) && (
                        <div>
                          <div className="mb-3 text-center">
                            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold gold-gradient text-accent-foreground">
                              مجموعة 5 طلاب
                            </span>
                          </div>
                          <ScheduleTable
                            grid={grid5}
                            showLive={false}
                            stage={stage}
                            grade={grade}
                            teachers={teachers}
                            now={now}
                          />
                          <p className="mt-3 text-center text-xs text-white/70">
                            {NOTE_SUB_5}
                          </p>
                        </div>
                      )}

                      {hasData(grid10) && (
                        <div>
                          <div className="mb-3 text-center">
                            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold navy-gradient text-primary-foreground border border-white/20">
                              مجموعة 10 طلاب
                            </span>
                          </div>
                          <ScheduleTable
                            grid={grid10}
                            showLive={false}
                            stage={stage}
                            grade={grade}
                            teachers={teachers}
                            now={now}
                          />
                          <p className="mt-3 text-center text-xs text-white/70">
                            {isPrep ? NOTE_SUB_10_PREP : NOTE_SUB_10_PRIMARY}
                          </p>
                        </div>
                      )}

                      <p className="text-center text-xs text-white/70">
                        للحجز والاستعلام:{" "}
                        <span dir="ltr">{BOOKING_PHONES.join(" - ")}</span>
                      </p>
                    </>
                  )}
                </div>

                <div className="flex justify-center gap-4 mt-6 flex-wrap">
                  <button
                    onClick={handleDownload}
                    className="gold-gradient text-accent-foreground px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg flex items-center gap-2"
                  >
                    <Download className="h-5 w-5" />
                    تحميل الجدول
                  </button>
                  {activeTab === "subscription" && (
                    <a
                      href={contactInfo.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-card border border-border text-foreground px-6 py-3 rounded-xl font-bold hover:border-accent/50 transition-all"
                    >
                      اشترك الآن
                    </a>
                  )}
                </div>
              </>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ScheduleSection;