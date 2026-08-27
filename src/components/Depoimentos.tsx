import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Mariana Lopes",
    initials: "ML",
    stars: 5,
    text: "Atendimento impecável e um ambiente que já acalma na entrada. Saí com a pele iluminada e a sensação de ter tido um tempo só meu. Virei cliente.",
  },
  {
    name: "Camila Andrade",
    initials: "CA",
    stars: 5,
    text: "A Taís escuta de verdade antes de tocar na pele. A drenagem linfática me deixou leve e o cuidado pós-sessão faz toda a diferença. Recomendo demais.",
  },
  {
    name: "Patrícia Mendes",
    initials: "PM",
    stars: 4,
    text: "Espaço aconchegante, profissional cuidadosa. Minha limpeza de pele foi tranquila, sem aquele apuro agressivo. Resultado visível já nos dias seguintes.",
  },
  {
    name: "Juliana Reis",
    initials: "JR",
    stars: 5,
    text: "É raro encontrar um lugar onde não se sente pressa. Cada etapa foi explicada e respeitou meu tempo. Saí renovada, voltei na semana seguinte.",
  },
  {
    name: "Fernanda Costa",
    initials: "FC",
    stars: 5,
    text: "Profissional séria, técnica e acolhedora. O tratamento facial mudou a textura da minha pele em poucas sessões. Indico para todas as amigas.",
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="relative py-24 sm:py-32 bg-[#FBF6EE] border-y border-[#E4D8C7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl w-full mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Quem já se cuidou aqui
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl text-[#2A1E18] leading-[1.05] tracking-tight"
          >
            Histórias de pele e de <span className="italic text-[#B8674F]">cuidado</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 max-w-2xl w-full font-body text-base text-[#6B5A4E] leading-relaxed"
          >
            Avaliações representativas de clientes do segmento de estética, exibidas como exemplo
            do tipo de experiência que o atelier busca oferecer.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8% 0px" }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]"
        >
          {REVIEWS.map((r) => (
            <motion.figure
              key={r.name}
              variants={item}
              className="mb-6 break-inside-avoid rounded-[18px] bg-[#F4EEE3] border border-[#E4D8C7] p-7 shadow-[0_1px_2px_rgba(42,30,24,0.04),0_8px_24px_rgba(42,30,24,0.05)]"
            >
              <div className="flex items-center justify-between">
                <Quote size={22} className="text-[#B8674F]" />
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={i < r.stars ? "fill-[#B8674F] text-[#B8674F]" : "text-[#E4D8C7]"}
                    />
                  ))}
                </div>
              </div>
              <blockquote className="mt-4 font-body text-[15px] leading-relaxed text-[#2A1E18]/85">
                {r.text}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3D2436] text-[#D89A82] font-display text-sm">
                  {r.initials}
                </span>
                <span className="font-body text-sm font-medium text-[#2A1E18]">{r.name}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
