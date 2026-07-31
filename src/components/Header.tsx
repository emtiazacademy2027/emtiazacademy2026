import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, GraduationCap } from "lucide-react";

const navItems = [
  { label: "الرئيسية", href: "#hero" },
  { label: "الجداول", href: "#schedule" },
  { label: "الاشتراك", href: "#subscription" },
  { label: "من نحن", href: "#about" },
  { label: "آراء الطلاب", href: "#testimonials" },
  { label: "الأسئلة الشائعة", href: "#faq" },
  { label: "تواصل معنا", href: "#contact" },
];

const Header = () => {
  const [isDark, setIsDark] = useState(false);
  const [showMarquee, setShowMarquee] = useState(true);
  const [showFullNav, setShowFullNav] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const current = window.scrollY;
          if (current > 80) setShowMarquee(false);
          else setShowMarquee(true);
          if (current > lastScroll && current > 200) setShowFullNav(false);
          else setShowFullNav(true);
          setLastScroll(current);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Marquee */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 gold-gradient text-accent-foreground py-2 text-sm font-bold transition-all duration-500 ${
          showMarquee ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="animate-marquee whitespace-nowrap">
          🎁 احجز حصتك المجانية الآن – المقاعد محدودة! &nbsp;&nbsp;&nbsp;&nbsp; 🎁 احجز حصتك المجانية الآن – المقاعد محدودة! &nbsp;&nbsp;&nbsp;&nbsp; 🎁 احجز حصتك المجانية الآن – المقاعد محدودة!
        </div>
      </div>

      {/* Full Navbar */}
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
          showMarquee ? "top-[36px]" : "top-0"
        } ${showFullNav ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}
      >
        <nav className="navy-gradient backdrop-blur-md border-b border-border/20 shadow-lg">
          <div className="container mx-auto flex items-center justify-between py-3 px-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-8 w-8 text-accent" />
              <span className="text-xl font-extrabold text-white">
                امتياز أكاديمي
              </span>
            </div>
            <ul className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-white/80 hover:text-accent hover:bg-white/10 transition-all duration-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg text-white/80 hover:text-accent hover:bg-white/10 transition-all duration-300"
                aria-label="تبديل الوضع"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-white/80 hover:text-accent transition-all"
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </nav>
        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden navy-gradient border-t border-border/20 animate-fade-in">
            <ul className="flex flex-col p-4 gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="w-full text-right px-4 py-3 rounded-lg text-sm font-semibold text-white/80 hover:text-accent hover:bg-white/10 transition-all"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Mini Navbar on scroll down */}
      <div
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
          !showFullNav ? "top-0 translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="navy-gradient backdrop-blur-md border-b border-border/20 shadow-md">
          <div className="container mx-auto flex items-center justify-between py-2 px-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-accent" />
              <span className="text-sm font-bold text-white">امتياز أكاديمي</span>
            </div>
            <div className="flex items-center gap-1">
              {navItems.slice(0, 4).map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="hidden sm:inline-block px-2 py-1 text-xs font-semibold text-white/70 hover:text-accent transition-all"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-1.5 rounded text-white/70 hover:text-accent transition-all"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
