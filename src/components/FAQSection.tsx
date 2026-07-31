import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "ما هي المراحل التعليمية المتاحة؟", a: "نوفر كورسات لجميع المراحل: الابتدائية والإعدادية والثانوية (عام وأزهري)." },
  { q: "هل يوجد حصة تجريبية مجانية؟", a: "نعم! يمكنك حضور حصة مجانية تجريبية قبل الاشتراك." },
  { q: "كيف يتم متابعة مستوى الطالب؟", a: "نقدم تقارير دورية لولي الأمر ونظام حضور إلكتروني متكامل." },
  { q: "ما هي مواعيد الحصص؟", a: "الحصص من 1:00 م حتى 9:00 م طوال أيام الأسبوع. يمكنك الاطلاع على الجدول التفصيلي." },
  { q: "هل يمكن الاشتراك في أكثر من مادة؟", a: "بالطبع! يمكنك اختيار أي عدد من المواد الدراسية." },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">الأسئلة الشائعة</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-20 h-1 gold-gradient mx-auto rounded-full origin-center"
          />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ x: -4 }}
              className="bg-card rounded-xl border border-border overflow-hidden hover:border-accent/30 transition-colors"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-right"
              >
                <span className="font-bold text-foreground">{faq.q}</span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown className="h-5 w-5 text-accent flex-shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
