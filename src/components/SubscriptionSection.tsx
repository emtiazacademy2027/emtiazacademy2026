import { useState } from "react";
import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";

const stageOptions = [
  { label: "رياض الأطفال", value: "kindergarten" },
  { label: "ابتدائي عام", value: "primary-general" },
  { label: "ابتدائي أزهري", value: "primary-azhar" },
  { label: "إعدادي عام", value: "prep-general" },
  { label: "إعدادي أزهري", value: "prep-azhar" },
  { label: "ثانوي عام", value: "secondary-general" },
  { label: "ثانوي أزهري", value: "secondary-azhar" },
];

const gradeOptions = [
  "تمهيدي 1", "تمهيدي 2", "Kg1", "Kg2",
  "الصف الأول الابتدائي", "الصف الثاني الابتدائي", "الصف الثالث الابتدائي",
  "الصف الرابع الابتدائي", "الصف الخامس الابتدائي", "الصف السادس الابتدائي",
  "الصف الأول الإعدادي", "الصف الثاني الإعدادي", "الصف الثالث الإعدادي",
  "الصف الأول الثانوي", "الصف الثاني الثانوي", "الصف الثالث الثانوي",
];

const groupCategories = ["فئة ال5 طلاب", "فئة ال10 طلاب", "خاص"];

const formField = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const SubscriptionSection = () => {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [stage, setStage] = useState("");
  const [phone, setPhone] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [subjects, setSubjects] = useState("");
  const [groupCategory, setGroupCategory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="subscription" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">الاشتراك</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-20 h-1 gold-gradient mx-auto rounded-full origin-center"
          />
        </motion.div>

        <motion.form
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-card rounded-2xl p-8 border border-border shadow-lg space-y-6"
        >
          <motion.div variants={formField}>
            <label className="block text-sm font-bold text-foreground mb-2">اسم الطالب</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all" placeholder="أدخل اسم الطالب" required />
          </motion.div>

          <motion.div variants={formField}>
            <label className="block text-sm font-bold text-foreground mb-2">المرحلة الدراسية</label>
            <select value={stage} onChange={(e) => setStage(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all" required>
              <option value="">اختر المرحلة</option>
              {stageOptions.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
            </select>
          </motion.div>

          <motion.div variants={formField}>
            <label className="block text-sm font-bold text-foreground mb-2">الصف الدراسي</label>
            <select value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all" required>
              <option value="">اختر الصف</option>
              {gradeOptions.map((g) => (<option key={g} value={g}>{g}</option>))}
            </select>
          </motion.div>
          <motion.div variants={formField}>
            <label className="block text-sm font-bold text-foreground mb-2">رقم ولي الأمر</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all" placeholder="01xxxxxxxxx" required />
          </motion.div>

          <motion.div variants={formField}>
            <label className="block text-sm font-bold text-foreground mb-2">رقم الطالب</label>
            <input type="tel" value={studentPhone} onChange={(e) => setStudentPhone(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all" placeholder="01xxxxxxxxx" required />
          </motion.div>

          <motion.div variants={formField}>
            <label className="block text-sm font-bold text-foreground mb-2">المواد الدراسية</label>
            <input type="text" value={subjects} onChange={(e) => setSubjects(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all" placeholder="اكتب المواد الدراسية" required />
          </motion.div>

          <motion.div variants={formField}>
            <label className="block text-sm font-bold text-foreground mb-2">اختيار المجموعة</label>
            <div className="flex flex-wrap gap-2">
              {groupCategories.map((cat) => (
                <motion.button
                  type="button"
                  key={cat}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setGroupCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    groupCategory === cat
                      ? "gold-gradient text-accent-foreground shadow-sm"
                      : "bg-secondary border border-border text-foreground hover:border-accent/50"
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div variants={formField}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full gold-gradient text-accent-foreground py-4 rounded-xl text-lg font-bold shadow-lg flex items-center justify-center gap-2"
            >
              <UserPlus className="h-5 w-5" />
              تأكيد الاشتراك
            </motion.button>
          </motion.div>

          {submitted && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center text-green-500 font-bold">
              ✅ تم إرسال طلب الاشتراك بنجاح!
            </motion.div>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export default SubscriptionSection;
