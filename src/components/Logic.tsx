"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "We analyze your business to find repetitive tasks and areas where custom software or AI can save you time and money.",
  },
  {
    num: "02",
    title: "Development",
    desc: "We build your custom AI agents, automated workflow systems, and premium web presence from the ground up.",
  },
  {
    num: "03",
    title: "Launch",
    desc: "We deploy your new automated systems, giving you a business that runs smoothly 24/7 without constant manual oversight.",
  }
];

export function Logic() {
  return (
    <section id="logic" className="py-24 px-6 max-w-7xl mx-auto border-t border-[var(--color-botify-border)]">
      <div className="mb-16 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 items-center justify-center md:justify-start gap-4 flex text-white">
          <span className="text-[#00FF9D] font-mono text-sm md:text-base">[ PROCESS ]</span>
          How We Work
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative">
        <div className="hidden md:block absolute top-[28px] left-[10%] right-[20%] h-[1px] bg-[var(--color-botify-border)]" />
        
        {steps.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: idx * 0.2, ease: [0.165, 0.84, 0.44, 1] }}
            className="relative z-10 flex flex-col group"
          >
            <div className="w-14 h-14 rounded bg-[#0D1111] botify-border flex items-center justify-center text-[#718096] font-mono text-xl font-bold mb-6 mx-auto md:mx-0 transition-colors duration-500 group-hover:text-[#00FF9D] group-hover:border-[#00FF9D]/50 group-hover:shadow-[0_0_15px_rgba(0,255,157,0.2)]">
              {step.num}
            </div>
            <div className="text-center md:text-left transition-transform duration-500 group-hover:-translate-y-1">
              <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-[#718096] leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
