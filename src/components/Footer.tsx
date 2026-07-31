import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const Footer = () => (
  <footer className="navy-gradient py-12 border-t border-border/20">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8"
      >
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="h-7 w-7 text-accent" />
            <span className="text-lg font-extrabold text-white">امتياز أكاديمي</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            أكاديمية تعليمية متخصصة تقدم كورسات شاملة لجميع المراحل التعليمية بأفضل أسلوب شرح.
          </p>
        </div>

        <div>
          <h4 className="text-accent font-bold mb-4">روابط سريعة</h4>
          <ul className="space-y-2 text-white/60 text-sm">
            {["الرئيسية", "الجداول", "الاشتراك", "من نحن", "تواصل معنا"].map((l) => (
              <li key={l}>
                <button className="hover:text-accent transition-colors hover:translate-x-[-4px] inline-block">{l}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-accent font-bold mb-4">المحاسبين</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            {[
              { name: "خالد المحمدى", phone: "01222283703" },
              { name: "أحمد ابراهيم", phone: "01000493822" },
              { name: "أمل عادل", phone: "01012152543" },
            ].map((acc) => (
              <li key={acc.phone}>
                <p className="font-bold text-white/90">محاسب: {acc.name}</p>
                <a href={`tel:${acc.phone}`} dir="ltr" className="hover:text-accent transition-colors">{acc.phone}</a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"
      >
        <p className="text-white/40 text-xs">© 2026 امتياز أكاديمي – جميع الحقوق محفوظة</p>
        <div className="flex gap-4 text-white/40 text-xs">
          <button className="hover:text-accent transition-colors">سياسة الخصوصية</button>
          <button className="hover:text-accent transition-colors">الشروط والأحكام</button>
        </div>
      </motion.div>
    </div>
  </footer>
);

export default Footer;
