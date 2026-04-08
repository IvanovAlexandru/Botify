"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setScrolled(window.scrollY > 50);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "/#systems", isHash: true },
    { name: "Process", href: "/#logic", isHash: true },
    { name: "Projects", href: "/projects", isHash: false },
    { name: "Contact", href: "/#command-center", isHash: true },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLElement>, href: string, isHash: boolean) => {
    if (!isHash) return; // Let next/link handle standard routes natively

    const anchor = href.split('#')[1];
    if (pathname !== "/") {
      // If not on homepage, router.push handles the redirect and native jump
      // We don't preventDefault so the standard behavior fires.
      return; 
    }

    // We are on the homepage, use custom offset smooth scroll
    e.preventDefault();
    const element = document.getElementById(anchor);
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
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-[#0D1111]/80 backdrop-blur-md border-b botify-border shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link 
          href="/" 
          onClick={(e) => handleScrollTo(e, "/#home", true)}
          className="text-white font-bold text-xl tracking-tighter flex items-center gap-2 group"
        >
          <div className="w-2 h-2 rounded-full bg-[#00FF9D] group-hover:shadow-[0_0_10px_#00FF9D] transition-shadow duration-300" />
          Botify.AI
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href, link.isHash)}
              className="text-sm font-mono text-[#718096] hover:text-[#00FF9D] transition-colors duration-300 relative group"
            >
              <span className={`opacity-0 group-hover:opacity-100 absolute -left-3 text-[#00FF9D] transition-opacity duration-300 ${pathname === link.href ? 'opacity-100' : ''}`}>
                {">"}
              </span>
              <span className={pathname === link.href ? "text-[#00FF9D]" : ""}>
                {link.name}
              </span>
            </Link>
          ))}
        </nav>

        <Link 
          href="/#command-center"
          onClick={(e) => handleScrollTo(e, "/#command-center", true)}
          className="md:hidden text-[#00FF9D] font-mono text-xs botify-border px-3 py-1.5 rounded hover:bg-[#00FF9D]/10 transition-colors"
        >
          Menu
        </Link>
      </div>
    </motion.header>
  );
}
