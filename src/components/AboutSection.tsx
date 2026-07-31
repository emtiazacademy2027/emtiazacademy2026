import { motion } from "framer-motion";
import { Eye, Target, Users, Award } from "lucide-react";

const cardVariant = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: "easeOut" as const } }
};

const AboutSection = () =>
<section id="about" className="py-20">
    <div className="container mx-auto px-4">
      <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-14">

        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">من نحن</h2>
        <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-20 h-1 gold-gradient mx-auto rounded-full origin-center" />

      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.15 }}
        className="space-y-6">

          <motion.div variants={cardVariant} whileHover={{ scale: 1.02 }} className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <Award className="h-6 w-6 text-accent" />
              نبذة عن الأكاديمية
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              امتياز أكاديمي هي أكاديمية تعليمية متخصصة تقدم كورسات شاملة لجميع المراحل التعليمية من الابتدائي وحتى الثانوي. نسعى لتقديم تعليم عالي الجودة بأسلوب مبسط واحترافي مع متابعة مستمرة لكل طالب.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {[
          { icon: Eye, title: "الرؤية", text: "أن نكون الخيار الأول لكل أسرة تبحث عن تعليم متميز" },
          { icon: Target, title: "الرسالة", text: "تمكين الطلاب من التفوق الأكاديمي بأحدث أساليب التعليم" }].
          map((item, i) =>
          <motion.div
            key={item.title}
            variants={cardVariant}
            whileHover={{ y: -4 }}
            className="bg-card rounded-xl p-5 border border-border text-center">

                <motion.div whileHover={{ scale: 1.2, rotate: 10 }}>
                  <item.icon className="h-8 w-8 text-accent mx-auto mb-2" />
                </motion.div>
                <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.text}</p>
              </motion.div>
          )}
          </div>
        </motion.div>

        <motion.div
        initial={{ opacity: 0, x: -50, rotateY: 8 }}
        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="space-y-6">

          <motion.div whileHover={{ scale: 1.02 }} className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <Users className="h-6 w-6 text-accent" />
              فريق العمل
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              يضم فريقنا نخبة من أفضل المعلمين المتخصصين في جميع المواد الدراسية، مع خبرة تمتد لسنوات في مجال التعليم.
            </p>
            <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-secondary/50 rounded-lg p-4 border border-accent/20">

              <p className="text-sm text-muted-foreground mb-1">مدير الأكاديمية</p>
              <p className="text-lg font-bold text-foreground">الأستاذ عاطف قطامش</p>
              <p className="text-sm text-accent mt-1">خبرة أكثر من 25 سنوات في التعليم</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>;


export default AboutSection;