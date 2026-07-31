import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Star, Award, Crown } from "lucide-react";
import confetti from "canvas-confetti";

const honoredStudents = [
  {
    name: "يوسف أحمد",
    stage: "الصف الثالث الإعدادي",
    message: "طالب متميز حصل على المركز الأول في امتحان الشهر بتفوق 🎉",
    avatar: "ي",
  },
  {
    name: "مريم خالد",
    stage: "الصف السادس الابتدائي",
    message: "أفضل طالبة في مادة الرياضيات هذا الشهر بدرجة كاملة ⭐",
    avatar: "م",
  },
  {
    name: "عمر حسام",
    stage: "الصف الأول الثانوي",
    message: "تحسن ملحوظ في جميع المواد وحصل على أعلى نسبة تقدم 🚀",
    avatar: "ع",
  },
  {
    name: "نور محمد",
    stage: "الصف الثاني الإعدادي",
    message: "طالبة مجتهدة ومثابرة حصلت على الدرجة النهائية في اللغة العربية 📚",
    avatar: "ن",
  },
];

const HonorSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);

      // Fire confetti from both sides
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        // Left side
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.6 },
          colors: ["#D4AF37", "#FFD700", "#1a365d", "#ffffff", "#f59e0b"],
        });
        // Right side
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.6 },
          colors: ["#D4AF37", "#FFD700", "#1a365d", "#ffffff", "#f59e0b"],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();

      // Big burst from center
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { x: 0.5, y: 0.5 },
          colors: ["#D4AF37", "#FFD700", "#1a365d", "#ffffff", "#f59e0b"],
        });
      }, 500);
    }
  }, [isInView, hasAnimated]);

  return (
    <section
      ref={sectionRef}
      id="honor"
      className="py-20 relative overflow-hidden"
    >
      {/* Animated light rays background */}
      {isInView && (
        <>
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-1 origin-bottom"
                style={{
                  height: "150%",
                  background: `linear-gradient(to top, transparent, hsl(42 90% 55% / 0.08))`,
                  rotate: `${i * 45}deg`,
                }}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 1 }}
              />
            ))}
          </div>

          {/* Sparkle particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute w-1 h-1 rounded-full bg-accent"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                delay: Math.random() * 2,
                duration: 2,
                repeat: Infinity,
                repeatDelay: Math.random() * 3,
              }}
            />
          ))}
        </>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full gold-gradient mb-4 shadow-lg"
          >
            <Trophy className="h-8 w-8 text-white" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            تكريم الطلاب المتميزين
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-20 h-1 gold-gradient mx-auto rounded-full origin-center"
          />
          <p className="text-muted-foreground mt-4 text-lg">
            🏆 نفتخر بطلابنا المتميزين هذا الشهر
          </p>
        </motion.div>

        {/* Students Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {honoredStudents.map((student, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3 + index * 0.15,
                type: "spring",
                stiffness: 150,
              }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group relative"
            >
              <div className="bg-card rounded-2xl p-6 border border-border text-center shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                {/* Crown icon on hover */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.15 }}
                  className="absolute top-2 left-1/2 -translate-x-1/2"
                >
                  <Crown className="h-5 w-5 text-accent" />
                </motion.div>

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at 50% 0%, hsl(42 90% 55% / 0.15), transparent 70%)",
                  }}
                />

                {/* Avatar */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.4 + index * 0.15,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className="relative mx-auto mb-4 mt-4"
                >
                  <div className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center mx-auto shadow-lg animate-pulse-gold">
                    <span className="text-2xl font-bold text-white">
                      {student.avatar}
                    </span>
                  </div>
                  <motion.div
                    className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-accent flex items-center justify-center shadow"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                  >
                    <Star className="h-4 w-4 text-white fill-white" />
                  </motion.div>
                </motion.div>

                {/* Info */}
                <h4 className="font-bold text-foreground text-lg mb-1">
                  {student.name}
                </h4>
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-3">
                  <Award className="h-3 w-3" />
                  {student.stage}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {student.message}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HonorSection;
