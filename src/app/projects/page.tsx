"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Data Intelligence Hub",
      description: "A high-performance enterprise dashboard for real-time analytics. Combines dark-mode aesthetics with robust data visualizations to track KPI metrics seamlessly.",
      tags: ["Next.js", "Analytics", "React"],
      image: "/projects/dashboard.png",
      href: "#",
    },
    {
      title: "Automated Lead Funnel",
      description: "A logic-driven workflow mapping multi-channel inputs. Processes, filters, and distributes thousands of leads per minute using seamless API connections.",
      tags: ["Make.com", "Zapier", "Flow"],
      image: "/projects/pipeline.png",
      href: "#",
    },
    {
      title: "Enterprise Knowledge RAG",
      description: "A retrieval augmented generation system allowing employees to semantic search internal company documents instantly. Secured and compliant.",
      tags: ["OpenAI", "Vector DB", "Search"],
      image: "/projects/rag.png",
      href: "#",
    },
    {
      title: "Autonomous Sales Agent",
      description: "A persistent, terminal-style chatbot capable of answering complex inquiries, booking appointments, and capturing client data automatically 24/7.",
      tags: ["LLM", "Agent", "Frontend"],
      image: "/projects/chatbot.png",
      href: "#",
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--color-botify-bg)] pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00FF9D]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[#00FF9D] font-mono text-sm">[ ARCHIVE ]</span>
            <div className="h-[1px] w-12 bg-[#00FF9D]/30" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Industrial Portfolio
          </h1>
          <p className="text-[#718096] max-w-2xl text-lg md:text-xl">
            A curated selection of autonomous systems, logic engines, and premium web architectures deployed in production environments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, idx) => (
            <motion.a
              href={project.href}
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.165, 0.84, 0.44, 1] }}
              className="group block"
            >
              <div className="glass-panel botify-border p-2 rounded-xl overflow-hidden mb-6 relative">
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-black/50">
                  <Image 
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1111] via-transparent to-transparent opacity-80" />
                </div>
                
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <div className="px-2">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono text-[#00FF9D] bg-[#00FF9D]/10 px-3 py-1 rounded botify-border">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00FF9D] transition-colors">
                  {project.title}
                </h2>
                <p className="text-[#718096] leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </main>
  );
}
