import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const slides = [
  { title: "امتياز أكاديمي… طريقك للتفوق", text: "كورسات ابتدائي وإعدادي وثانوي بأفضل أسلوب شرح" },
  { title: "شرح مبسط + متابعة مستمرة", text: "نظام تعليمي حديث يضمن أفضل النتائج" },
  { title: "مراجعات نهائية قوية قبل الامتحان", text: "أقوى التدريبات والاختبارات الشاملة" },
  { title: "احجز دروسك للعام الدراسي 2027/2028", text: "ابدأ رحلتك نحو التفوق مع امتياز أكاديمي" },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 navy-gradient opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />

      <div className="container mx-auto relative z-10 px-4 py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              {slides[current].title}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 leading-relaxed">
              {slides[current].text}
            </p>
            <button
              onClick={() => document.querySelector("#subscription")?.scrollIntoView({ behavior: "smooth" })}
              className="gold-gradient text-accent-foreground px-8 py-4 rounded-xl text-lg font-bold hover:scale-105 transition-transform duration-300 shadow-xl animate-pulse-gold"
            >
              سجّل الآن
            </button>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-3 rounded-full transition-all duration-300 ${
                i === current ? "w-10 bg-accent" : "w-3 bg-white/30"
              }`}
            />
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={() => setCurrent((p) => (p - 1 + slides.length) % slides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-accent/20 text-white transition-all hidden md:block"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
        <button
          onClick={() => setCurrent((p) => (p + 1) % slides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-accent/20 text-white transition-all hidden md:block"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;
