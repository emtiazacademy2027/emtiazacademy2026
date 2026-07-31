import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Users, Layers, UserCheck, School } from "lucide-react";

const stats = [
  { icon: Users, value: 500, label: "طالب", prefix: "+" },
  { icon: Layers, value: 20, label: "مجموعة", prefix: "+" },
  { icon: UserCheck, value: 5, label: "مدرسين", prefix: "+" },
  { icon: School, value: 3, label: "مراحل تعليمية", prefix: "+" },
];

const Counter = ({ target, prefix }: { target: number; prefix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target]);

  return <div ref={ref} className="text-4xl md:text-5xl font-extrabold text-accent">{prefix}{count}</div>;
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 40, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, type: "spring" as const, bounce: 0.4 } },
};

const CountersSection = () => (
  <section className="py-20 navy-gradient relative overflow-hidden">
    {/* Decorative floating circles */}
    <motion.div
      animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-10 left-10 w-32 h-32 rounded-full bg-accent/5 blur-2xl"
    />
    <motion.div
      animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-accent/5 blur-3xl"
    />

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {stats.map((s) => (
          <motion.div
            key={s.label}
            variants={item}
            whileHover={{ scale: 1.08 }}
            className="text-center"
          >
            <motion.div
              whileHover={{ rotate: [0, -15, 15, 0] }}
              transition={{ duration: 0.4 }}
            >
              <s.icon className="h-10 w-10 text-accent mx-auto mb-4" />
            </motion.div>
            <Counter target={s.value} prefix={s.prefix} />
            <p className="text-white/70 mt-2 font-semibold">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default CountersSection;
