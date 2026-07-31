import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Mail, Send } from "lucide-react";
import { useState } from "react";

const contactItems = [
  { icon: Phone, label: "رقم الهاتف", value: "+201007416114", dir: "ltr" as const, bg: "navy-gradient" },
  { icon: Mail, label: "البريد الإلكتروني", value: "info@imtiazacademy.com", bg: "navy-gradient" },
  { icon: MapPin, label: "العنوان", value: "القاهرة، مصر", bg: "navy-gradient" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ContactSection = () => {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">تواصل معنا</h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-20 h-1 gold-gradient mx-auto rounded-full origin-center"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactItems.map((c) => (
              <motion.div key={c.label} variants={item} whileHover={{ x: -6, scale: 1.02 }} className="flex items-center gap-4 bg-card rounded-xl p-4 border border-border">
                <div className={`w-12 h-12 rounded-full ${c.bg} flex items-center justify-center`}>
                  <c.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{c.label}</p>
                  <p className="font-bold text-foreground" dir={c.dir}>{c.value}</p>
                </div>
              </motion.div>
            ))}

            <motion.a
              variants={item}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/201007416114"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-500/10 rounded-xl p-4 border border-green-500/30 hover:bg-green-500/20 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">واتساب مباشر</p>
                <p className="font-bold text-foreground">تواصل معنا الآن</p>
              </div>
            </motion.a>
          </motion.div>

          <div className="space-y-6">
            <motion.form
              initial={{ opacity: 0, y: 40, rotateX: 5 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); }}
              className="bg-card rounded-2xl p-6 border border-border space-y-3"
            >
              <input type="text" placeholder="الاسم" className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-sm" required />
              <input type="email" placeholder="البريد الإلكتروني" className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-sm" required />
              <textarea rows={3} placeholder="رسالتك..." className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none transition-all text-sm" required />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full gold-gradient text-accent-foreground py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg text-sm"
              >
                <Send className="h-4 w-4" />إرسال الرسالة
              </motion.button>
              {sent && (
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center text-green-500 font-bold text-sm">
                  ✅ تم إرسال رسالتك بنجاح!
                </motion.p>
              )}
            </motion.form>

            {/* إدارة الأكاديمية */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-5 border border-border text-center"
            >
              <p className="text-sm text-muted-foreground mb-1">إدارة الأكاديمية</p>
              <p className="font-bold text-foreground text-lg">أ/ عاطف قطامش</p>
              <a href="tel:+201060565678" dir="ltr" className="text-accent font-semibold hover:underline">+201060565678</a>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
