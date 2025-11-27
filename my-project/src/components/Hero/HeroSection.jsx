import React from "react";
import { motion, useViewportScroll, useTransform } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import sphere from "../../resources/sphere.png"; // <-- your PNG

const CTAButton = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="relative inline-block px-6 py-3 font-semibold text-white overflow-hidden rounded-lg cursor-pointer group"
    style={{ backgroundColor: "#D4B77D" }} // Champagne Gold
  >
    {/* Sliding overlay  hover */}
    <span className="absolute inset-0 bg-[#1D4E89] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
    <span className="relative flex items-center justify-center gap-2">
      <FaWhatsapp className="w-5 h-5" />
      {children}
    </span>
  </a>
);

const HeroSection = () => {
  const { scrollYProgress } = useViewportScroll();

  const bgGradient = useTransform(
    scrollYProgress,
    [0, 0.2],
    [
      "linear-gradient(180deg, #F5F7FA 0%, #DCE7F2 100%)",
      "linear-gradient(180deg, #DCE7F2 0%, #b8d9ffff 100%)",
    ]
  );

  return (
    <motion.section
      className="relative flex flex-col items-center justify-center text-center min-h-screen px-4 md:px-8 overflow-hidden"
      style={{ background: bgGradient }}
    >


      {/* Headline */}
      <motion.h1
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 relative z-10"
        style={{ color: "#0A0A0A", fontWeight: 800 }}
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        Change Your <span style={{ color: "#D4B77D" }}>Life</span> Forever
      </motion.h1>

      <motion.p
        className="text-lg sm:text-xl md:text-2xl max-w-2xl mb-16 leading-relaxed relative z-10"
        style={{ color: "#0A0A0A" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Your journey starts today. I’ll guide you every step of the way.
      </motion.p>

      {/* Decorative Wave Separator */}
      <motion.div
        className="absolute bottom-0 w-full overflow-hidden"
        style={{ height: 100 }}
        initial={{ y: 20, opacity: 0.7 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#0A1A2F"
            fillOpacity="1"
            d="M0,128L60,144C120,160,240,192,360,192C480,192,600,160,720,138.7C840,117,960,107,1080,128C1200,149,1320,203,1380,229.3L1440,256L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>
      </motion.div>

      {/* Floating Ball in the Middle */}
      <motion.div
        className="absolute bottom-16 w-8 h-8 rounded-full"
        style={{ backgroundColor: "#D4B77D", boxShadow: "0 0 20px #D4B77D80" }}
        initial={{ y: 10, opacity: 0.5 }}
        animate={{ y: -10, opacity: 1 }}
        transition={{ yoyo: Infinity, duration: 1.5, ease: "easeInOut" }}
      />
    </motion.section>
  );
};

export default HeroSection;
