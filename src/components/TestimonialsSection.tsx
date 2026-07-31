import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  { name: "أحمد محمد", stage: "الصف الثالث الإعدادي", text: "الأكاديمية غيرت مستوايا تمامًا، شرح ممتاز ومتابعة مستمرة من المدرسين.", rating: 5 },
  { name: "سارة علي", stage: "الصف الأول الثانوي", text: "أفضل مكان للتعليم، المدرسين بيشرحوا بطريقة مبسطة جدًا وبيهتموا بكل طالب.", rating: 5 },
  { name: "محمد إبراهيم", stage: "الصف السادس الابتدائي", text: "ابني تحسن كتير بعد ما اشترك في الأكاديمية، شكرًا لكل المدرسين.", rating: 5 },
  { name: "فاطمة حسن", stage: "الصف الثاني الإعدادي", text: "المراجعات النهائية كانت ممتازة ومفيدة جدًا قبل الامتحان.", rating: 4 },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section id="testimonials" className="py-20 bg-secondary/50 relative overflow-hidden">
      {/* Decorative quote marks */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.03 }}
        viewport={{ once: true }}
        className="absolute top-8 right-8 text-[200px] font-serif text-accent leading-none select-none pointer-events-none"
      >
        "
      </motion.div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">آراء الطلاب</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-20 h-1 gold-gradient mx-auto rounded-full origin-center"
          />
        </motion.div>

        <div className="max-w-2xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-card rounded-2xl p-8 border border-border text-center shadow-lg"
            >
              <motion.div
                initial={{ rotate: -20, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Quote className="h-10 w-10 text-accent/30 mx-auto mb-4" />
              </motion.div>
              <p className="text-lg text-foreground mb-6 leading-relaxed">"{testimonials[current].text}"</p>
              <div className="flex justify-center gap-1 mb-3">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                  >
                    <Star className="h-5 w-5 fill-accent text-accent" />
                  </motion.div>
                ))}
              </div>
              <h4 className="font-bold text-foreground">{testimonials[current].name}</h4>
              <p className="text-muted-foreground text-sm">{testimonials[current].stage}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)}
              className="p-2 rounded-full bg-card border border-border hover:border-accent transition-all"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </motion.button>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-3 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-accent" : "w-3 bg-muted-foreground/30"}`}
              />
            ))}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrent((p) => (p + 1) % testimonials.length)}
              className="p-2 rounded-full bg-card border border-border hover:border-accent transition-all"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
