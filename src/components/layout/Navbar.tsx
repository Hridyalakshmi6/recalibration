import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const googleFormsUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScDjwcUeLjkYnU8qe7cYUxTJnVH04bfN8y2ONed8Deu5dalRg/viewform?usp=publish-editor';

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-xl shadow-2xl border-b border-amber-500/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <motion.h1
            whileHover={{ letterSpacing: "0.05em" }}
            transition={{ duration: 0.3 }}
            className="font-playfair text-2xl font-semibold text-white tracking-wide"
          >
            Recalibration
          </motion.h1>
        </Link>

        {/* Navigation Links & CTA */}
        <div className="hidden md:flex gap-10 items-center">
          {/* Links */}
          <motion.a 
            href="#about"
            whileHover={{ color: "#fbbf24" }}
            transition={{ duration: 0.2 }}
            className="text-white font-medium transition-colors duration-200 hover:text-amber-400"
          >
            About
          </motion.a>

          <motion.a
            href="#schedule"
            whileHover={{ color: "#fbbf24" }}
            transition={{ duration: 0.2 }}
            className="text-white font-medium transition-colors duration-200 hover:text-amber-400"
          >
            Schedule
          </motion.a>
          c
          {/* Register Button */}
          <motion.button
            onClick={() => window.location.href = googleFormsUrl}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(251, 191, 36, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-7 py-2.5 rounded-lg shadow-lg transition-all duration-200 inline-block cursor-pointer"
          >
            Register
          </motion.button>
        </div>

        {/* Mobile Menu Button (Placeholder for future mobile nav) */}
        <div className="md:hidden">
          <button className="text-white p-2">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
