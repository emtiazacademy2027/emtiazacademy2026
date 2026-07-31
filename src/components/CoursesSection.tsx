import { motion } from "framer-motion";
import { BookOpen, Calculator, FlaskConical, Globe2, Languages, BookMarked } from "lucide-react";

const courses = [
  { icon: BookOpen, name: "لغة عربية", desc: "نحو وصرف وبلاغة وأدب – شرح مبسط وشامل" },
  { icon: Calculator, name: "رياضيات", desc: "جبر وهندسة وحساب مثلثات – تمارين مكثفة" },
  { icon: FlaskConical, name: "علوم", desc: "فيزياء وكيمياء وأحياء – تجارب وتطبيقات" },
  { icon: Globe2, name: "دراسات", desc: "جغرافيا وتاريخ – خرائط ومراجعات شاملة" },
  { icon: Languages, name: "لغة إنجليزية", desc: "قواعد ومحادثة وقراءة – أسلوب تفاعلي" },
  { icon: BookMarked, name: "لغة فرنسية", desc: "مع الأستاذ علي – شرح احترافي ومبسط" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 60, rotateX: 15 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const CoursesSection = () => (
  <section id="courses" className="py-20 bg-secondary/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
          المناهج والكورسات المقدمة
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
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {courses.map((course) => (
          <motion.div
            key={course.name}
            variants={item}
            whileHover={{ y: -8, boxShadow: "0 20px 40px -12px hsl(42 90% 55% / 0.15)" }}
            className="group bg-card rounded-xl p-6 border border-border hover:border-accent/50 transition-colors duration-500"
          >
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
              transition={{ duration: 0.5 }}
              className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-4"
            >
              <course.icon className="h-7 w-7 text-accent-foreground" />
            </motion.div>
            <h3 className="text-xl font-bold text-foreground mb-2">{course.name}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{course.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default CoursesSection;
