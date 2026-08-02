import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import CoursesSection from "@/components/CoursesSection";
import ScheduleSection from "@/components/ScheduleSection";
import GroupsSection from "@/components/GroupsSection"; // ✅ تم التعديل هنا
import FeaturesSection from "@/components/FeaturesSection";
import CountersSection from "@/components/CountersSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import HonorSection from "@/components/HonorSection";
import AboutSection from "@/components/AboutSection";
import SubscriptionSection from "@/components/SubscriptionSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      <Header />
      <main>
        <HeroSlider />
        <CoursesSection />
        <ScheduleSection />
        <GroupsSection />
        <FeaturesSection />
        <CountersSection />
        <TestimonialsSection />
        <HonorSection />
        <AboutSection />
        <SubscriptionSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/201007416114"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" as const, stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="تواصل عبر واتساب"
      >
        <MessageCircle className="h-7 w-7 text-white" />
      </motion.a>
    </div>
  );
};

export default Index;