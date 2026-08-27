import { motion } from "framer-motion";
import { UserRound, Clock, Leaf, Eye, MapPin, ShieldCheck } from "lucide-react";

const ITEMS = [
  {
    icon: UserRound,
    title: "Atendimento individual",
    desc: "Sem salas cheias nem fila de clientes. Você é a única pessoa naquele horário, com a atenção integral da esteticista do início ao fim da sessão.",
  },
  {
    icon: Eye,
    title: "Avaliação antes de tudo",
    desc: "Nenhum procedimento começa sem entender sua pele, seu histórico e seus objetivos. O plano nasce da observação — não de um cardápio fixo.",
  },
  {
    icon: Leaf,
    title: "Cosmética consciente",
    desc: "Produtos selecionados com critério, priorizando ativos eficazes e toleráveis. O que toca a sua pele é escolhido com propósito, não por costume.",
  },
  {
    icon: Clock,
    title: "Tempo que respeita o tempo",
    desc: "Sessões com duração real, sem pressa de virar a cadeira. O cuidado precisa de tempo para acontecer — e aqui ele tem.",
  },
  {
    icon: MapPin,
    title: "Atelier acolhedor",
    desc: "Um espaço pequeno no melhor sentido: íntimo, silencioso, pensado para você desacelerar desde o momento em que entra pela porta.",
  },
  {
    icon: ShieldCheck,
    title: "Técnica e responsabilidade",
    desc: "Procedimentos conduzidos por técnica em estética, com protocolos de higiene e biossegurança. Cuidado bonito é, antes de tudo, cuidado seguro.",
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Differentials() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#FBF6EE] border-y border-[#E4D8C7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow"
            >
              Por que o atelier
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-4xl sm:text-5xl text-[#2A1E18] leading-[1.05] tracking-tight"
            >
              Seis razões para confiar a sua pele a este espaço.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-5 font-body text-base text-[#6B5A4E] leading-relaxed"
          >
            Não é sobre fazer mais — é sobre fazer com atenção. Cada escolha aqui existe para que
            você saia melhor do que entrou, e volte porque confiou.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8% 0px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12"
        >
          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div key={it.title} variants={item} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B8674F]/40 text-[#B8674F]">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-body text-[11px] text-[#B8674F] tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-lg text-[#2A1E18]">{it.title}</h3>
                  </div>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#6B5A4E]">{it.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
