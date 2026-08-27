import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Quote } from "lucide-react";

export default function Ambiente() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section id="ambiente" className="relative py-24 sm:py-32 bg-[#3D2436] text-[#F4EEE3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-center">
          {/* image */}
          <div ref={ref} className="md:col-span-7 relative">
            <div className="relative overflow-hidden rounded-[24px] shadow-2xl ring-1 ring-[#F4EEE3]/10">
              <motion.img
                style={{ y: imgY }}
                src="https://images.pexels.com/photos/35844822/pexels-photo-35844822.png?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Interior do atelier com decoração vintage, cadeiras roxas e plantas de bambu"
                loading="lazy"
                className="w-full h-[340px] sm:h-[480px] md:h-[560px] object-cover scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3D2436]/55 via-transparent to-[#3D2436]/15" />
            </div>

            <motion.div
              style={{ y: cardY }}
              className="absolute -bottom-6 -right-2 sm:right-6 max-w-[260px] rounded-2xl bg-[#FBF6EE] text-[#2A1E18] p-5 shadow-xl"
            >
              <Quote size={18} className="text-[#B8674F]" />
              <p className="mt-2 font-display text-base leading-snug">
                Cadeiras que convidam a ficar, luz que não apressa, silêncio que cuida.
              </p>
            </motion.div>
          </div>

          {/* text */}
          <div className="md:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow text-[#D89A82]"
            >
              O ambiente
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-display text-4xl sm:text-5xl leading-[1.05] tracking-tight"
            >
              Um espaço que <span className="italic text-[#D89A82]">desacelera</span> antes do primeiro toque.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 font-body text-base text-[#F4EEE3]/75 leading-relaxed"
            >
              O atelier foi pensado para que o cuidado comece na porta. Decoração acolhedora,
              cadeiras que abraçam, plantas que trazem vida e uma luz quente que convida a
              respirar mais fundo. Nada aqui é frio ou clínico — é um lugar para sentir-se bem
              antes mesmo do procedimento começar.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-8 flex flex-col gap-3"
            >
              {[
                "Atendimento individual, sem sobreposição de horários",
                "Ambiente silencioso, ideal para desligar do dia",
                "Higiene e biossegurança em cada sessão",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 font-body text-sm text-[#F4EEE3]/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8674F]" />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>

        <p className="mt-16 max-w-2xl w-full mx-auto text-center font-body text-xs text-[#F4EEE3]/50 relative z-10 px-4">
          Fotografia: Emirhan Sayar · Pexels
        </p>
      </div>
    </section>
  );
}
