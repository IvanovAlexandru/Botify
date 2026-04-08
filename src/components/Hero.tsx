"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("command-center");
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden w-full px-6">
      {/* Subtle emerald radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[#00FF9D]/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.165, 0.84, 0.44, 1] }} // Power4.out easing
        className="relative z-10 text-center flex flex-col items-center max-w-4xl mx-auto"
      >
        <div className="inline-flex items-center gap-3 px-4 py-2 mb-10 rounded-full botify-border bg-[#0D1111]/80 backdrop-blur-md">
          <div className="w-2 h-2 rounded-full bg-[#00FF9D] shadow-[0_0_10px_#00FF9D] animate-pulse" />
          <span className="text-xs md:text-sm font-mono text-[#718096] uppercase tracking-widest">
            System Online // Botify.AI
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 leading-[1.1]">
          Automating<br />Your Business.
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-[#718096] mb-12 font-medium leading-relaxed">
          We help businesses save time and scale by automating repetitive tasks with custom AI solutions. A boutique digital agency combining beautiful design with powerful AI.
        </p>

        <Link 
          href="/#command-center" 
          onClick={handleScrollTo}
          className="px-8 py-4 rounded-lg botify-border bg-[#0D1111]/80 hover:bg-white/5 text-white font-mono tracking-wide transition-all duration-300 backdrop-blur-md relative overflow-hidden group"
        >
          <span className="relative z-10 uppercase text-sm font-semibold tracking-widest">Start_Project</span>
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#00FF9D] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </Link>
      </motion.div>
    </section>
  );
}
