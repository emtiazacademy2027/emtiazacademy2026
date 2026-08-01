export type Teacher = {
  name: string;
  subject: string | string[];
  grades: string[];
  zoomUrl: string;
  status: "active" | "inactive";
};

const arabicDigits = /[٠-٩]/g;
const digitMap: Record<string, string> = {
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

const normalize = (value: string) => value
  .toLowerCase()
  .replace(arabicDigits, (digit) => digitMap[digit])
  .replace(/[إأآ]/g, "ا")
  .replace(/ى/g, "ي")
  .replace(/ة/g, "ه")
  .replace(/[^a-z0-9\u0621-\u064a]+/g, "")
  .trim();

const subjectFamily = (subject: string) => {
  const value = normalize(subject);
  if (/(french|فرنس)/.test(value) || value === "f") return "french";
  if (/(ازهر)/.test(value)) return "azhar";
  if (/(english|انجليز)/.test(value)) return "english";
  if (/math/.test(value)) return "math-languages";
  if (/(رياض|حساب|ماث)/.test(value)) return "math-arabic";
  if (/(كيمياء|chemistry)/.test(value)) return "chemistry";
  if (/(احياء|biology)/.test(value)) return "biology";
  if (/(science|علوم)/.test(value)) return "science";
  if (/(عرب)/.test(value)) return "arabic";
  if (/(دراس|تاريخ|جغرافي)/.test(value)) return "social";
  return value;
};

export const toTeacherGrade = (stage: string, grade: string) => {
  const stageName = normalize(stage);
  if (stageName.includes("ابتدائي")) return `${grade} الابتدائي`;
  if (stageName.includes("اعدادي")) return `${grade} الإعدادي`;
  if (stageName.includes("ثانوي")) return `${grade} الثانوي`;
  return grade;
};

export const findTeacher = (teachers: Teacher[], stage: string, grade: string, subject: string) => {
  const wantedGrade = normalize(toTeacherGrade(stage, grade));
  const wantedSubject = subjectFamily(subject);

  return teachers.find((teacher) =>
    teacher.grades.some((teacherGrade) => normalize(teacherGrade) === wantedGrade) &&
    (Array.isArray(teacher.subject) ? teacher.subject : [teacher.subject])
      .some((teacherSubject) => subjectFamily(teacherSubject) === wantedSubject),
  );
};
