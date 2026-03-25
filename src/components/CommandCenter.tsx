"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { submitContact } from "@/app/actions/contact";

export function CommandCenter() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isPending, startTransition] = useTransition();

  async function clientAction(formData: FormData) {
    startTransition(async () => {
      const result = await submitContact(formData);
      if (result?.error) {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("success");
      }
    });
  }

  return (
    <section id="command-center" className="py-24 px-6 max-w-4xl mx-auto mb-24 border-t border-[var(--color-botify-border)]">
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white">
          Contact Us
        </h2>
        <p className="text-[#718096]">Ready to automate? Get in touch and let's discuss your project.</p>
      </div>

      <motion.form 
        action={clientAction}
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
        className="glass-panel p-1"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[var(--color-botify-border)] w-full">
          <div className="bg-[#0D1111]">
            <input 
              required
              name="name"
              type="text" 
              placeholder="Full Name" 
              className="w-full bg-transparent p-6 text-white placeholder:text-[#3A4A4A] focus:outline-none focus:ring-1 focus:ring-[#00FF9D] font-mono text-sm transition-shadow"
            />
          </div>
          <div className="bg-[#0D1111]">
            <input 
              required
              name="email"
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-transparent p-6 text-white placeholder:text-[#3A4A4A] focus:outline-none focus:ring-1 focus:ring-[#00FF9D] font-mono text-sm transition-shadow"
            />
          </div>
          <div className="bg-[#0D1111] md:col-span-2">
             <textarea 
              required
              name="message"
              rows={5}
              placeholder="Tell us about your project..." 
              className="w-full bg-transparent p-6 text-white placeholder:text-[#3A4A4A] focus:outline-none focus:ring-1 focus:ring-[#00FF9D] font-mono text-sm resize-none transition-shadow"
            />
          </div>
        </div>
        
        <div className="mt-8 mb-6 flex justify-end px-6 md:px-8">
          <button 
            type="submit"
            disabled={isPending || status === "success"}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded botify-border bg-white/5 hover:bg-[#00FF9D]/10 hover:border-[#00FF9D]/50 hover:text-[#00FF9D] text-white font-mono text-sm tracking-widest uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group w-full md:w-auto overflow-hidden relative"
          >
            {status === "idle" && !isPending && (
              <>
                <span className="relative z-10">Send_Message</span> 
                <Send size={16} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                <div className="absolute inset-x-0 bottom-0 h-[1px] bg-[#00FF9D] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </>
            )}
            {isPending && <span className="animate-pulse flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#00FF9D]" /> Sending...</span>}
            {status === "success" && <span className="text-[#00FF9D]">Message_Sent!</span>}
            {status === "error" && <span className="text-red-500">Transmission_Failed</span>}
          </button>
        </div>
      </motion.form>
    </section>
  );
}
