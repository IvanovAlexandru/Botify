"use client";

import { motion } from "framer-motion";
import { Copyleft, ServerCog, Cpu, Workflow } from "lucide-react";

export function Systems() {
  return (
    <section id="systems" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 items-center gap-4 flex text-white">
          <span className="text-[#00FF9D] font-mono text-sm md:text-base">[ SERVICES ]</span>
          Core Offerings
        </h2>
        <p className="text-[#718096] max-w-xl text-lg">
          We build custom websites, AI chat assistants, and automated workflows designed to help your business grow and save hours of manual work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        {/* MOD-01 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
          className="md:col-span-2 glass-panel p-8 relative group overflow-hidden flex flex-col justify-end"
        >
          <div className="absolute top-0 right-0 p-8 text-[#2D3333] transition-colors group-hover:text-[#00FF9D]/20">
            <ServerCog size={120} strokeWidth={1} />
          </div>
          <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
            <div className="botify-border rounded bg-black/40 px-3 py-1 w-fit mb-4 text-[#00FF9D] font-mono text-xs">MOD-01</div>
            <h3 className="text-2xl font-bold text-white mb-2">Premium Website Development</h3>
            <p className="text-[#718096] max-w-md">We build lightning-fast, secure, and beautiful websites that capture your audience's attention and convert visitors into loyal customers.</p>
          </div>
        </motion.div>

        {/* MOD-02 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.165, 0.84, 0.44, 1] }}
          className="glass-panel p-8 relative group overflow-hidden flex flex-col justify-end"
        >
          <div className="absolute top-0 right-0 p-8 text-[#2D3333] transition-colors group-hover:text-[#00FF9D]/20">
            <Cpu size={80} strokeWidth={1} />
          </div>
          <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
            <div className="botify-border rounded bg-black/40 px-3 py-1 w-fit mb-4 text-[#00FF9D] font-mono text-xs">MOD-02</div>
            <h3 className="text-xl font-bold text-white mb-2">Custom AI Chatbots</h3>
            <p className="text-[#718096] text-sm">Smart AI assistants built for your business that can handle customer support, capture leads, and answer questions 24/7.</p>
          </div>
        </motion.div>

        {/* MOD-03 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.165, 0.84, 0.44, 1] }}
          className="md:col-span-3 glass-panel p-8 relative group overflow-hidden flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00FF9D]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          <div className="relative z-10 max-w-xl transition-transform duration-500 group-hover:translate-x-2">
            <div className="botify-border rounded bg-black/40 px-3 py-1 w-fit mb-4 text-[#00FF9D] font-mono text-xs">MOD-03</div>
            <h3 className="text-2xl font-bold text-white mb-2">Business Automation</h3>
            <p className="text-[#718096]">We connect your favorite apps to automate repetitive tasks, saving you hours of manual work every week so you can focus on what matters.</p>
          </div>
          <div className="relative z-10 p-5 botify-border rounded-lg bg-black/40 text-[#718096] transition-colors duration-500 group-hover:text-[#00FF9D] group-hover:bg-[#00FF9D]/10">
            <Workflow size={48} strokeWidth={1.5} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
