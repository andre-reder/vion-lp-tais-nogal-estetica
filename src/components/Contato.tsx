import { motion } from "framer-motion";
import { MessageCircle, Phone, MapPin, Clock, ExternalLink, ArrowRight } from "lucide-react";

export default function Contato() {
  return (
    <section id="contato" className="relative py-24 sm:py-32 bg-[#3D2436] text-[#F4EEE3] overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-[#B8674F]/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-[#7C8A6E]/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* CTA */}
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-[#D89A82]"
            >
              Sua vez
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight"
            >
              Que tal a sua pele ser a <span className="italic text-[#D89A82]">próxima</span> a ser cuidada?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 max-w-xl w-full font-body text-base sm:text-lg text-[#F4EEE3]/75 leading-relaxed"
            >
              Agende sua avaliação pelo WhatsApp. Em poucos minutos combinamos o horário e o
              melhor caminho para o cuidado que a sua pele está pedindo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <a
                href="https://wa.me/5512996161740"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#B8674F] px-7 py-4 text-[#FBF6EE] font-body text-base font-medium hover:bg-[#A05640] transition-colors"
              >
                <MessageCircle size={18} />
                Agendar pelo WhatsApp
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="tel:+5512996161740"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D89A82]/50 bg-white/5 backdrop-blur-sm px-7 py-4 text-[#F4EEE3] font-body text-base font-medium hover:border-[#D89A82] transition-colors"
              >
                <Phone size={16} />
                (12) 99616-1740
              </a>
            </motion.div>
          </div>

          {/* info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-5 rounded-[18px] bg-[#FBF6EE] text-[#2A1E18] p-7 sm:p-8 shadow-2xl"
          >
            <h3 className="font-display text-xl mb-6">Onde me encontrar</h3>
            <ul className="flex flex-col gap-5">
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3D2436] text-[#D89A82]">
                  <MapPin size={16} />
                </span>
                <div>
                  <p className="font-body text-sm font-medium text-[#2A1E18]">Endereço</p>
                  <p className="mt-1 font-body text-sm text-[#6B5A4E] leading-relaxed">
                    Avenida Hiroshima, 93 — Jardim Oriente<br />
                    São José dos Campos · SP · 12236-040
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3D2436] text-[#D89A82]">
                  <Phone size={16} />
                </span>
                <div>
                  <p className="font-body text-sm font-medium text-[#2A1E18]">Telefone</p>
                  <a href="tel:+5512996161740" className="mt-1 block font-body text-sm text-[#6B5A4E] hover:text-[#B8674F] transition-colors">
                    (12) 99616-1740
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3D2436] text-[#D89A82]">
                  <Clock size={16} />
                </span>
                <div>
                  <p className="font-body text-sm font-medium text-[#2A1E18]">Atendimento</p>
                  <p className="mt-1 font-body text-sm text-[#6B5A4E] leading-relaxed">
                    Com hora marcada, previamente agendada pelo WhatsApp.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3D2436] text-[#D89A82]">
                  <ExternalLink size={16} />
                </span>
                <div>
                  <p className="font-body text-sm font-medium text-[#2A1E18]">Facebook</p>
                  <a
                    href="https://www.facebook.com/318106058830766"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-body text-sm text-[#B8674F] hover:underline"
                  >
                    Taís Nogal no Facebook
                  </a>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
