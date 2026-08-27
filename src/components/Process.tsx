import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarHeart, Search, Sparkles, Smile } from "lucide-react";

const STEPS = [
  {
    icon: CalendarHeart,
    title: "Agende seu horário",
    desc: "Pelo WhatsApp você combina data e horário. Já conta, em poucas linhas, o que te trouxe — isso ajuda a preparar a sua recepção.",
  },
  {
    icon: Search,
    title: "Avaliação & escuta",
    desc: "No atelier, conversamos sobre sua pele, seu histórico e seus objetivos. Avalio condições, restrições e defino o protocolo certo para você.",
  },
  {
    icon: Sparkles,
    title: "A sessão",
    desc: "Conduzo o procedimento com calma e técnica, explicando cada etapa. Você relaxa, acompanha ou simplesmente descansa — o tempo é seu.",
  },
  {
    icon: Smile,
    title: "Resultado & cuidado em casa",
    desc: "Ao final, revisamos o resultado e combinamos os cuidados de casa e os próximos passos. Você sai com orientação clara, não com dúvidas.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="processo" className="relative py-24 sm:py-32 bg-[#F4EEE3] overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-[#E4D8C7] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl w-full mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            O ritual
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl text-[#2A1E18] leading-[1.05] tracking-tight"
          >
            Quatro tempos, do <span className="italic text-[#B8674F]">agendar</span> ao resultado.
          </motion.h2>
        </div>

        <div ref={ref} className="relative pl-8 sm:pl-12">
          {/* thread */}
          <div className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-px bg-[#E4D8C7]" aria-hidden />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "0% 0%" }}
            className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-px bg-[#B8674F]"
            aria-hidden
          />

          <div className="flex flex-col gap-12 sm:gap-16">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-12% 0px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid sm:grid-cols-12 gap-4 sm:gap-8 items-start"
                >
                  <div className="absolute -left-8 sm:-left-12 top-0 flex h-6 w-6 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#3D2436] text-[#D89A82] ring-4 ring-[#F4EEE3]">
                    <Icon size={14} className="sm:hidden" />
                    <Icon size={18} className="hidden sm:block" />
                  </div>

                  <div className="sm:col-span-3">
                    <span className="font-display text-5xl sm:text-6xl text-[#B8674F]/30 tabular-nums leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-2xl sm:text-3xl text-[#2A1E18] leading-tight">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-2xl w-full font-body text-base text-[#6B5A4E] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
