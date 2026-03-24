import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, Grid3X3, Heart, MessageCircle, User } from "lucide-react";

const navItems = [
  { name: "Home", icon: Home, href: "#home" },
  { name: "Gallery", icon: Grid3X3, href: "#gallery" },
  { name: "Services", icon: Heart, href: "#services" },
  { name: "Chat", icon: MessageCircle, href: "#chat" },
  { name: "Profile", icon: User, href: "#consultants" },
];

export function BottomNav() {
  const [activeTab, setActiveTab] = useState("Home");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleClick = (item: typeof navItems[0]) => {
    setActiveTab(item.name);
    const element = document.querySelector(item.href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: isVisible ? 0 : 100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
    >
      {/* Blur backdrop */}
      <div className="absolute inset-0 bg-card/90 backdrop-blur-xl border-t border-border" />
      
      {/* Safe area padding for iOS */}
      <div className="relative px-2 pt-2 pb-safe">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = activeTab === item.name;
            const Icon = item.icon;
            
            return (
              <button
                key={item.name}
                onClick={() => handleClick(item)}
                className="relative flex flex-col items-center justify-center py-2 px-4 min-w-[64px] group"
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -top-1 w-12 h-1 rounded-full gradient-hero"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                
                {/* Icon with animation */}
                <motion.div
                  animate={{ 
                    scale: isActive ? 1.1 : 1,
                    y: isActive ? -2 : 0
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className={`p-1.5 rounded-xl transition-colors ${
                    isActive 
                      ? "gradient-hero text-primary-foreground" 
                      : "text-muted-foreground group-hover:text-primary"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </motion.div>
                
                {/* Label */}
                <span className={`text-[10px] font-medium mt-1 transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}>
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
