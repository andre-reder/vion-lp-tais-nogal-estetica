import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Star } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[calc(100svh-5.25rem)] flex items-center pt-4 pb-6 sm:pt-10 sm:pb-16 overflow-hidden"
    >
      {/* ambient decor */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#D89A82]/25 blur-3xl" />
        <div className="absolute bottom-0 -left-32 h-[360px] w-[360px] rounded-full bg-[#7C8A6E]/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #2A1E18 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-center">
          {/* text */}
          <motion.div style={{ y: textY }} className="md:col-span-7 order-2 md:order-1">
            <motion.div custom={0} variants={reveal} initial="hidden" animate="show" className="eyebrow mb-4 sm:mb-5">
              São José dos Campos · Estética &amp; Bem-Estar
            </motion.div>

            <h1 className="font-display text-[#2A1E18] leading-[0.98] tracking-tight text-[2rem] sm:text-5xl lg:text-[3.75rem]">
              <motion.span custom={1} variants={reveal} initial="hidden" animate="show" className="block">
                Estética como
              </motion.span>
              <motion.span custom={2} variants={reveal} initial="hidden" animate="show" className="block">
                um <span className="italic text-[#B8674F]">ritual</span> seu.
              </motion.span>
            </h1>

            <motion.p
              custom={3}
              variants={reveal}
              initial="hidden"
              animate="show"
              className="mt-4 sm:mt-5 max-w-xl w-full font-body text-base sm:text-lg text-[#6B5A4E] leading-relaxed"
            >
              Um atelier de cuidado conduzido por Taís Nogal, técnica em estética. Procedimentos
              faciais e corporais pensados para a sua pele, o seu tempo e o seu jeito de habitar o corpo.
            </motion.p>

            <motion.div
              custom={4}
              variants={reveal}
              initial="hidden"
              animate="show"
              className="mt-5 sm:mt-7 flex flex-row flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="https://wa.me/5512996161740"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#B8674F] px-6 py-3 sm:py-3.5 text-[#FBF6EE] font-body text-sm font-medium hover:bg-[#A05640] transition-colors"
              >
                Agendar avaliação
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-[#2A1E18] bg-[#F4EDE2] px-6 py-3 sm:py-3.5 text-[#2A1E18] font-body text-sm font-medium hover:border-[#B8674F] hover:text-[#B8674F] transition-colors"
              >
                Ver serviços
              </a>
            </motion.div>

            <motion.div
              custom={5}
              variants={reveal}
              initial="hidden"
              animate="show"
              className="hidden sm:flex mt-8 items-center gap-3"
            >
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={15} className="fill-[#B8674F] text-[#B8674F]" />
                ))}
              </div>
              <span className="font-body text-xs text-[#6B5A4E]">
                Cuidado autoral, de quem trata uma pele de cada vez.
              </span>
            </motion.div>
          </motion.div>

          {/* image */}
          <motion.div
            style={{ y: imgY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="md:col-span-5 order-1 md:order-2"
          >
            <div className="relative">
              <div className="absolute -inset-3 sm:-inset-4 rounded-[28px] bg-[#3D2436]/8" aria-hidden />
              <div className="relative overflow-hidden rounded-[24px] shadow-2xl ring-1 ring-[#2A1E18]/10 max-h-[26vh] sm:max-h-[60vh] md:max-h-[72vh]">
                <img
                  src="https://images.pexels.com/photos/35844822/pexels-photo-35844822.png?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt="Salão acolhedor com decoração vintage, cadeiras roxas e plantas de bambu"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D2436]/30 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 sm:-left-6 rounded-2xl bg-[#FBF6EE] shadow-xl px-4 py-3 max-w-[200px]">
                <p className="font-body text-[10px] uppercase tracking-[0.2em] text-[#6B5A4E]">O atelier</p>
                <p className="font-display text-sm text-[#2A1E18] leading-snug mt-0.5">Um espaço pensado para desacelerar.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
