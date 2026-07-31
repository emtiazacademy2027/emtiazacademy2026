import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, Users, CheckCircle, Facebook } from "lucide-react";

const stages = ["الروضة", "الابتدائية", "الإعدادية", "الثانوية"];
const gradesByStage: Record<string, string[]> = {
  الروضة: ["الروضة"],
  الابتدائية: ["الصف الأول", "الصف الثاني", "الصف الثالث", "الصف الرابع", "الصف الخامس", "الصف السادس"],
  الإعدادية: ["الصف الأول", "الصف الثاني", "الصف الثالث"],
  الثانوية: ["الصف الأول", "الصف الثاني", "الصف الثالث"],
};

const groupsByStageAndGrade: Record<string, Record<string, Array<{ name: string; type: "whatsapp" | "facebook" | "telegram"; url: string; students: number }>>> = {
  الروضة: {
    الروضة: [
      { name: "جروب واتساب الروضة 1", type: "whatsapp", url: "https://chat.whatsapp.com/HiMU0v7n0ZWG9guRA4QyWP", students: 120 },
      { name: "جروب واتساب الروضة 2", type: "whatsapp", url: "https://chat.whatsapp.com/JIdC5aXmKjn0gd0MQUVwzW", students: 120 },
      { name: "مميز الروضة واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/KXuDSSVAJm6HfuJGLUi9Ct", students: 140 },
      { name: "جروب تليجرام الروضة", type: "telegram", url: "https://t.me/emtiazkg", students: 220 },
      { name: "جروب فيسبوك الروضة", type: "facebook", url: "https://www.facebook.com/share/Y9TUvoErcG9nDbYR/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3", students: 500 },
    ],
  },
  الابتدائية: {
    "الصف الثاني": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/JIekb0ATTP401Ab2txaamB", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/KPBVzisMeqVExLYnqOAcvK", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/BYwvAdRA5UE1UwhnFFMSf9", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/B7oj8azz7Kj1mQ753TQVDa?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/HUmsFkofvqP4ttSLuyyj3m?s=cl&p=a&ilr=0&amv=3", students: 120 },
      { name: "مميز الأول والثاني واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/GhOl7zTGAqXIRCHq0rteZg", students: 140 },
      { name: "جروب تليجرام الثاني", type: "telegram", url: "https://t.me/emtiazg1", students: 220 },
      { name: "جروب فيسبوك الثاني", type: "facebook", url: "https://www.facebook.com/share/g/18TSMoUaFm/", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الثالث": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/IXUYC2ay1D8027SeFu3QKS", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/J35gbEREiAgKDAyAX51QuU", students: 120 },
      { name: "مميز الأول والثاني واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/GhOl7zTGAqXIRCHq0rteZg", students: 140 },
      { name: "جروب تليجرام الثالث", type: "telegram", url: "https://t.me/emtiazg2", students: 220 },
      { name: "جروب فيسبوك الثالث", type: "facebook", url: "https://www.facebook.com/share/8crM55Uj3g6s6CK8/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الرابع": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/FQffaP1JDQKEwjk569YRMQ", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/DUsdY0G6k5S31nTWx1qmLP", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/BY8EheQrSFFBDMYmpCxYmA", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/Blxf1JbsbL1DmiZvZFnvs0", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/Ia1nKfIyIjZC4RE6pYjkEv", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/D7XsEl38h36FVz9ElVLvzy", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/FRf3NozX2BnFyjtopcVLuZ", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Gj0odBLex8RIwia7Bwxiyb", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/Db9vO6eNR7J1GqW4AQcjES?s=cl&p=a&ilr=0&amv=3", students: 120 },
      { name: "مميز الثالث والرابع واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/D5DOWgP0h8b0gZgAncIzoH", students: 140 },
      { name: "جروب تليجرام الرابع", type: "telegram", url: "https://t.me/emtiazg3", students: 220 },
      { name: "جروب فيسبوك الرابع", type: "facebook", url: "https://www.facebook.com/share/BijqdSkZPoFSSqFo/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف الخامس": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/DCsUtju8DFdBXWB930Btbd", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/KSv8SE6hZMx6iOvxWsnSUJ", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/CJI3YLU7Vhl8EKMexz3z1z", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/EzpmyI2HuZ7Aj8RILPCFW2", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/JtdjzOAU7YnCqWdIEuLR2k", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/CkG9iZSdV0X7ccP8FnFOss", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/HLDz6UATUz6HdlfR1C8eYv", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/BmlsUscmfIl2xQCzI6nH4D", students: 120 },
      { name: "مميز الثالث والرابع واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/D5DOWgP0h8b0gZgAncIzoH", students: 140 },
      { name: "جروب تليجرام الخامس", type: "telegram", url: "https://t.me/emtiazg4", students: 220 },
      { name: "جروب فيسبوك الخامس", type: "facebook", url: "https://www.facebook.com/share/GJadN67Ze6tW6std/?mibextid=A7sQZp", students: 450 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
    "الصف السادس": [
      { name: "جروب واتساب 1", type: "whatsapp", url: "https://chat.whatsapp.com/F9YXStq31GI8RFTQaobZ0d", students: 120 },
      { name: "جروب واتساب 2", type: "whatsapp", url: "https://chat.whatsapp.com/Ic7moSIRqSq6DI2uBLYqy7", students: 120 },
      { name: "جروب واتساب 3", type: "whatsapp", url: "https://chat.whatsapp.com/KDqIyaiWtOo8ggGCT93mK6", students: 120 },
      { name: "جروب واتساب 4", type: "whatsapp", url: "https://chat.whatsapp.com/HQPswtBzme387vCUU8mwNL", students: 120 },
      { name: "جروب واتساب 5", type: "whatsapp", url: "https://chat.whatsapp.com/FGZvl3CVUJGIXApkIELU1j", students: 120 },
      { name: "جروب واتساب 6", type: "whatsapp", url: "https://chat.whatsapp.com/EYgPt3zfMdxGWtMB1iMzxb", students: 120 },
      { name: "جروب واتساب 7", type: "whatsapp", url: "https://chat.whatsapp.com/HplllB7OgYs6SSsSpaidFM", students: 120 },
      { name: "جروب واتساب 8", type: "whatsapp", url: "https://chat.whatsapp.com/Lob6aG1LBrzHzuKmiRmLYM", students: 120 },
      { name: "جروب واتساب 9", type: "whatsapp", url: "https://chat.whatsapp.com/JpuHYAXXH0V3yUNcx2ZcLR?mode=ems_copy_t", students: 120 },
      { name: "جروب واتساب 10", type: "whatsapp", url: "https://chat.whatsapp.com/FG7VmCZ3fIi8OPqR0Ixk1P?mode=ems_copy_t", students: 120 },
      { name: "مميز الخامس والسادس واتساب", type: "whatsapp", url: "https://chat.whatsapp.com/INJ9L7RXBRm9pNGvi31APb", students: 140 },
      { name: "جروب تليجرام السادس", type: "telegram", url: "https://t.me/emtiazg5", students: 220 },
      { name: "جروب فيسبوك السادس", type: "facebook", url: "https://www.facebook.com/share/PmBD6Fb9H5LWaeXG/?mibextid=A7sQZp", students: 450 },
      { name: "ماسنجر السادس", type: "facebook", url: "https://m.me/ch/AbZlUJ0xnyrgvPr6/?send_source=cm%3Acopy_invite_link", students: 400 },
      { name: "صفحة فيسبوك", type: "facebook", url: "https://www.facebook.com/share/1Ap3ygGjnS/", students: 800 },
      { name: "قناة تليجرام", type: "telegram", url: "https://t.me/mratefkatameshgrade4", students: 700 },
      { name: "قناة واتساب", type: "whatsapp", url: "https://whatsapp.com/channel/0029Va7ED4F2UPBQfpKblM3c", students: 500 },
    ],
  },
};

const GroupsSection = () => {
  const [stage, setStage] = useState("");
  const [grade, setGrade] = useState("");

  const groups = useMemo(() => {
    if (!stage || !grade) return [];
    return (groupsByStageAndGrade[stage]?.[grade] ?? []).filter((group) => Boolean(group.url));
  }, [grade, stage]);

  return (
    <section id="groups" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">الجروبات</h2>
          <div className="w-20 h-1 gold-gradient mx-auto rounded-full" />
        </motion.div>

        {/* Stage tabs */}
        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          {stages.map((s) => (
            <button
              key={s}
              onClick={() => { setStage(s); setGrade(""); }}
              className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                stage === s ? "navy-gradient text-primary-foreground shadow-md" : "bg-card border border-border text-foreground hover:border-accent/50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {stage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center gap-2 mb-8 flex-wrap">
            {gradesByStage[stage].map((g) => (
              <button
                key={g}
                onClick={() => setGrade(g)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  grade === g ? "bg-accent text-accent-foreground shadow-md" : "bg-card border border-border text-foreground hover:border-accent/50"
                }`}
              >
                {g}
              </button>
            ))}
          </motion.div>
        )}

        {grade && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {groups.length > 0 ? (
              groups.map((g, i) => (
                <div
                  key={`${g.name}-${i}`}
                  className="rounded-xl p-4 border bg-card border-border hover:border-accent/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {g.type === "facebook" && <Facebook className="h-5 w-5 text-blue-500" />}
                      {g.type === "whatsapp" && <MessageCircle className="h-5 w-5 text-green-500" />}
                      {g.type === "telegram" && <Send className="h-5 w-5 text-sky-500" />}
                      <span className="font-bold text-foreground text-sm">{g.name}</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-green-500"><CheckCircle className="h-3 w-3" />متاح</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                    <Users className="h-3 w-3" />{g.students} طالب
                  </div>
                  <a
                    href={g.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-2 rounded-lg text-sm font-bold transition-all gold-gradient text-accent-foreground hover:scale-105 text-center"
                  >
                    انضمام
                  </a>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-xl border border-dashed border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
                لا توجد روابط متاحة لهذا الصف حاليًا.
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default GroupsSection;
