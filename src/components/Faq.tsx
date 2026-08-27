import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Como faço para agendar?",
    a: "O agendamento é feito pelo WhatsApp. Você combina data e horário e, se quiser, adianta o que está buscando — isso ajuda a preparar a sua recepção no atelier.",
  },
  {
    q: "Preciso de hora marcada ou atende sem agendamento?",
    a: "O atendimento é com hora marcada, para garantir que você tenha o espaço e a atenção integral da esteticista durante toda a sessão, sem sobreposição.",
  },
  {
    q: "Quais formas de pagamento são aceitas?",
    a: "As formas de pagamento habituais do segmento são aceitas. Confirme as opções disponíveis no momento do agendamento pelo WhatsApp.",
  },
  {
    q: "Há atendimento a domicílio?",
    a: "O cuidado é conduzido no atelier, onde o ambiente, a higiene e os equipamentos estão preparados para garantir a segurança e a qualidade da sessão.",
  },
  {
    q: "Tem estacionamento próximo?",
    a: "O atelier fica no Jardim Oriente, em São José dos Campos, região com opções de estacionamento e fácil acesso. Pergunte no agendamento sobre as melhores opções.",
  },
  {
    q: "Quanto tempo dura uma sessão?",
    a: "Varia conforme o procedimento. Sessões faciais costumam ser mais curtas; protocolos corporais e combinados pedem mais tempo. A duração exata é combinada no agendamento.",
  },
  {
    q: "Posso combinar mais de um procedimento na mesma visita?",
    a: "Sim, quando faz sentido para a sua pele e seu tempo. Essa combinação é definida na avaliação para que o cuidado aconteça com calma e segurança.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 sm:py-32 bg-[#F4EEE3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow"
            >
              Perguntas frequentes
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-4xl sm:text-5xl text-[#2A1E18] leading-[1.05] tracking-tight"
            >
              Tudo o que você pode querer saber antes de vir.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 font-body text-base text-[#6B5A4E] leading-relaxed"
            >
              Não encontrou sua resposta? Escreva no WhatsApp — é sempre um prazer conversar antes
              do primeiro horário.
            </motion.p>
          </div>

          <div className="md:col-span-7">
            <div className="flex flex-col divide-y divide-[#E4D8C7] border-y border-[#E4D8C7]">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-6 py-5 text-left group"
                    >
                      <span className="font-display text-lg sm:text-xl text-[#2A1E18] group-hover:text-[#B8674F] transition-colors">
                        {f.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B8674F]/40 text-[#B8674F]"
                      >
                        <Plus size={16} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-12 font-body text-base text-[#6B5A4E] leading-relaxed">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
