"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, SendHorizontal, TerminalSquare } from "lucide-react";

export function Console() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: "agent" | "user", content: string}[]>([
    { role: "agent", content: "Hi there! I'm the Botify.AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsTyping(true);

    // Simulated API response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "agent", content: "Thanks for your message! Our team is currently reviewing it. For a faster response, please use the contact form below." }]);
      setIsTyping(false);
    }, 1500);
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        {/* Floating Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,255,157,0.4)] hover:shadow-[0_0_30px_rgba(0,255,157,0.6)] hover:scale-105 transition-all duration-300 focus:outline-none ${isOpen ? 'bg-[#0D1111] text-[#00FF9D] botify-border' : 'bg-[#00FF9D] text-[#0D1111]'}`}
          aria-label="Toggle Console"
        >
          {isOpen ? <X size={24} /> : <Bot size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.165, 0.84, 0.44, 1] }}
            className="fixed bottom-24 right-6 w-[350px] md:w-[400px] h-[500px] glass-panel flex flex-col z-50 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
          >
            {/* Header */}
            <div className="bg-[#00FF9D]/10 border-b border-[var(--color-botify-border)] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TerminalSquare size={16} className="text-[#00FF9D]" />
                <span className="font-mono text-sm text-[#00FF9D]">botify_assistant</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-[#718096] hover:text-white transition-colors"
                aria-label="Close Console"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs md:text-sm bg-[#0D1111]/80 backdrop-blur-xl custom-scrollbar relative">
              {messages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  <div className={`max-w-[85%] rounded p-3 ${
                    msg.role === "user" 
                      ? "bg-white/10 text-white botify-border" 
                      : "bg-transparent text-[#00FF9D] border-l-2 border-[#00FF9D]/30 pl-4 py-1"
                  }`}>
                    {msg.role === "agent" && <span className="opacity-50 mr-2 text-xs">{">"}</span>}
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                   <div className="bg-transparent text-[#00FF9D] border-l-2 border-[#00FF9D]/30 pl-4 py-1 max-w-[85%] flex gap-2 items-center">
                     <span className="opacity-50 text-xs">{">"}</span>
                     <div className="w-1.5 h-3 bg-[#00FF9D] animate-pulse" />
                   </div>
                </div>
              )}
              <div ref={bottomRef} className="h-2" />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 border-t border-[var(--color-botify-border)] bg-[#0D1111]">
              <div className="relative flex items-center group">
                <span className="absolute left-3 text-[#00FF9D] font-mono text-sm">{">"}</span>
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full bg-transparent py-3 pl-8 pr-12 text-white placeholder:text-[#3A4A4A] focus:outline-none font-mono text-sm rounded transition-colors"
                />
                <button 
                  type="submit" 
                  disabled={!input.trim()}
                  className="absolute right-3 p-1.5 rounded-sm bg-[#00FF9D]/10 text-[#00FF9D] hover:bg-[#00FF9D] hover:text-[#0D1111] disabled:opacity-30 disabled:hover:bg-[#00FF9D]/10 disabled:hover:text-[#00FF9D] transition-colors"
                >
                  <SendHorizontal size={14} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 157, 0.3);
        }
      `}} />
    </>
  );
}
