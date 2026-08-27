import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";

const LINKS = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Ambiente", href: "#ambiente" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMd, setIsMd] = useState(false);
  const [isSm, setIsSm] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const md = window.matchMedia("(min-width: 768px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const update = () => {
      setIsMd(md.matches);
      setIsSm(sm.matches);
    };
    update();
    md.addEventListener("change", update);
    sm.addEventListener("change", update);
    return () => {
      md.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        className={`sticky top-0 z-50 backdrop-blur-md transition-colors duration-300 border-b ${
          scrolled
            ? "bg-[#F4EEE3] border-[#E4D8C7]"
            : "bg-[#F4EEE3] border-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="group flex items-center gap-2.5 shrink-0" aria-label="Taís Nogal Estética — início">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#3D2436] text-[#F4EEE3] font-display text-lg leading-none">
              T
              <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#B8674F]" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] sm:text-base text-[#2A1E18] tracking-tight">Taís Nogal</span>
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[#6B5A4E]">Estética</span>
            </span>
          </a>

          {isMd && (
            <ul className="flex items-center gap-4 lg:gap-7">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group relative font-body text-sm text-[#2A1E18] hover:text-[#B8674F] transition-colors"
                  >
                    {l.label}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#B8674F] transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-3 shrink-0">
            {isSm && (
              <a
                href="https://wa.me/5512996161740"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#3D2436] px-5 py-2.5 text-[#F4EEE3] font-body text-sm font-medium hover:bg-[#2A1A24] transition-colors"
              >
                <MessageCircle size={15} />
                Agendar
              </a>
            )}
            {!isMd && (
              <button
                onClick={() => setOpen(true)}
                aria-label="Abrir menu"
                aria-expanded={open}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4D8C7] text-[#2A1E18]"
              >
                <Menu size={18} />
              </button>
            )}
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55]"
          >
            <div className="absolute inset-0 bg-[#2A1E18]/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="absolute right-0 top-0 h-full w-[82%] max-w-sm bg-[#FBF6EE] p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-lg text-[#2A1E18]">Menu</span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4D8C7] text-[#2A1E18]"
                >
                  <X size={18} />
                </button>
              </div>
              <ul className="flex flex-col gap-1">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 font-display text-2xl text-[#2A1E18] border-b border-[#E4D8C7]/60"
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href="https://wa.me/5512996161740"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#B8674F] px-6 py-4 text-[#FBF6EE] font-body text-base font-medium"
              >
                <MessageCircle size={18} />
                Agendar pelo WhatsApp
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
