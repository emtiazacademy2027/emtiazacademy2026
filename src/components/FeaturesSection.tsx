import { motion } from "framer-motion";
import { Users, BookOpen, Award, School, Monitor, Gift } from "lucide-react";

const features = [
  { icon: Users, title: "مدرسين متخصصين", desc: "نخبة من أفضل المعلمين في كل مادة" },
  { icon: BookOpen, title: "شرح مبسط", desc: "أسلوب تعليمي سهل ومفهوم للجميع" },
  { icon: Award, title: "متابعة مستمرة", desc: "تقارير دورية لولي الأمر عن مستوى الطالب" },
  { icon: School, title: "مجموعات صغيرة", desc: "عدد محدود لضمان أفضل تعليم" },
  { icon: Monitor, title: "نظام حضور إلكتروني", desc: "تسجيل حضور دقيق لكل حصة" },
  { icon: Gift, title: "حصة مجانية تجريبية", desc: "جرّب قبل الاشتراك بدون أي التزام" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.7, filter: "blur(8px)" },
  show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.5, ease: "easeOut" as const } },
};

const FeaturesSection = () => (
  <section id="features" className="py-20">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
          مميزات الأكاديمية
        </h2>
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
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={item}
            whileHover={{ y: -6, scale: 1.03 }}
            className="text-center p-6 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-shadow duration-300"
          >
            <motion.div
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="w-16 h-16 rounded-full navy-gradient flex items-center justify-center mx-auto mb-4"
            >
              <f.icon className="h-8 w-8 text-accent" />
            </motion.div>
            <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
            <p className="text-muted-foreground text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default FeaturesSection;
