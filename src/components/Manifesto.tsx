import { motion } from "framer-motion";

const WORDS = [
  "Cuidar", "de", "si", "não", "é", "vaidade.", "É", "a", "forma", "mais", "antiga", "de", "dizer", "ao", "corpo", "que", "ele", "importa.",
];

export default function Manifesto() {
  return (
    <section id="manifesto" className="relative py-24 sm:py-32 bg-[#3D2436] text-[#F4EEE3] overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute top-1/4 -right-32 h-[400px] w-[400px] rounded-full bg-[#B8674F]/15 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-[#D89A82]"
            >
              Manifesto
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-3xl sm:text-4xl leading-tight"
            >
              O cuidado tem <span className="italic text-[#D89A82]">tempo</span> próprio.
            </motion.h2>
          </div>

          <div className="md:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-2xl sm:text-3xl lg:text-[2.4rem] leading-[1.25] tracking-tight text-[#F4EEE3]/90"
            >
              {WORDS.map((w, i) => (
                <span key={i}>
                  {" "}
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0.18 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-15% 0px" }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 grid sm:grid-cols-2 gap-8"
            >
              <p className="font-body text-base leading-relaxed text-[#F4EEE3]/75">
                A estética que pratico não corre contra o relógio nem promete milagres. Ela observa a
                pele, escuta o que ela pede e responde com técnica, presença e paciência. Cada sessão
                é uma conversa entre o seu corpo e o meu olhar de profissional.
              </p>
              <p className="font-body text-base leading-relaxed text-[#F4EEE3]/75">
                Aqui não há esteiras de atendimento nem pressa de linha de montagem. Você é recebida,
                avaliada e acompanhada — da primeira visita ao resultado que se constrói no tempo
                certo da sua pele. É estética como cuidado, não como produto de prateleira.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
