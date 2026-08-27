import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function ConceptBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("tn_concept_dismissed");
    if (!dismissed) setOpen(true);
  }, []);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem("tn_concept_dismissed", "1");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-[60] w-full bg-[#3D2436] text-[#F4EEE3]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-2.5 flex items-center gap-3">
            <p className="text-[11px] leading-relaxed text-[#F4EEE3] font-body flex-1">
              Proposta conceitual não oficial. Conteúdo e dados podem ser fictícios e devem ser confirmados antes da publicação.
            </p>
            <button
              onClick={close}
              aria-label="Fechar aviso"
              className="shrink-0 text-[#F4EEE3] hover:text-[#F4EEE3]/70 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
