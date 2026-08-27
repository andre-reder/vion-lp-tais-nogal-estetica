import { motion } from "framer-motion";
import { Sparkles, Leaf, Sun, Droplets, HeartHandshake, Gem } from "lucide-react";

const SERVICES = [
  {
    icon: Sparkles,
    title: "Limpeza de pele profunda",
    desc: "Higienização, esfoliação, vaporização e extração cuidadosa para desobstruir poros e devolver luminosidade. Inclui máscara final e proteção solar — o ponto de partida de qualquer rotina saudável.",
    tag: "Facial",
  },
  {
    icon: Sun,
    title: "Tratamentos faciais anti-idade",
    desc: "Protocolos para firmeza, viço e suavidade de linhas, conduzidos com cosméticos selecionados e técnicas de massagem facial. Pensados para o seu tipo de pele e ritmo de vida, sem promessas vazias.",
    tag: "Facial",
  },
  {
    icon: Droplets,
    title: "Hidratação e revitalização",
    desc: "Sessões focadas em repor água, lipídios e nutrientes para peles ressecadas, opacas ou desvitalizadas. Resultado: toque macio, viço visível e uma sensação de pele descansada.",
    tag: "Facial",
  },
  {
    icon: Leaf,
    title: "Drenagem linfática corporal",
    desc: "Manobras suaves e rítmicas que estimulam o sistema linfático, reduzem retenção de líquido e promovem leveza. Indicada para cansaço, inchaço e como apoio a rotinas de autocuidado.",
    tag: "Corporal",
  },
  {
    icon: Gem,
    title: "Massagem modeladora",
    desc: "Trabalho intensivo sobre o tecido adiposo e muscular, com movimentos firmes e direcionados. Complementa atividade física e hábitos saudáveis para um contorno mais definido e tonificado.",
    tag: "Corporal",
  },
  {
    icon: HeartHandshake,
    title: "Cuidados & rituais sob medida",
    desc: "Sessões combinadas de facial e corporal, montadas a partir da sua avaliação. O espaço para quem busca uma pausa real — pele tratada, corpo descansado, mente mais leve ao sair.",
    tag: "Experiência",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Services() {
  return (
    <section id="servicos" className="relative py-24 sm:py-32 bg-[#F4EEE3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl w-full">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Serviços
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl text-[#2A1E18] leading-[1.05] tracking-tight"
          >
            Procedimentos que tratam <span className="italic text-[#B8674F]">pele e presença</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 max-w-2xl w-full font-body text-base sm:text-lg text-[#6B5A4E] leading-relaxed"
          >
            Do facial ao corporal, cada procedimento começa com avaliação e escuta. Abaixo, o
            repertório que conduzo no atelier — sempre adaptado ao que a sua pele e o seu corpo
            precisam naquele dia.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8% 0px" }}
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex flex-col h-full rounded-[18px] bg-[#FBF6EE] border border-[#E4D8C7] p-7 shadow-[0_1px_2px_rgba(42,30,24,0.04),0_8px_24px_rgba(42,30,24,0.06)] hover:shadow-[0_4px_12px_rgba(42,30,24,0.08),0_24px_60px_rgba(42,30,24,0.12)] transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3D2436] text-[#D89A82] group-hover:bg-[#B8674F] group-hover:text-[#FBF6EE] transition-colors">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 font-display text-xl text-[#2A1E18] leading-snug">{s.title}</h3>
                <p className="mt-3 mb-6 flex-1 font-body text-sm leading-relaxed text-[#6B5A4E]">
                  {s.desc}
                </p>
                <span className="self-start rounded-full border border-[#B8674F]/40 px-3 py-1 font-body text-[11px] uppercase tracking-[0.18em] text-[#B8674F]">
                  {s.tag}
                </span>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 max-w-2xl w-full mx-auto text-center font-body text-sm text-[#6B5A4E] relative z-10 px-4"
        >
          Não encontrou o procedimento que procurava? Conte o que você busca no WhatsApp — muitos
          protocolos são montados a partir da sua necessidade específica.
        </motion.p>
      </div>
    </section>
  );
}
