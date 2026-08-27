import { MessageCircle, Phone, MapPin, ExternalLink, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#2A1E18] text-[#F4EEE3] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3D2436] text-[#D89A82] font-display text-lg">
                T
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-base text-[#F4EEE3]">Taís Nogal</span>
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[#F4EEE3]/60">Estética</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm font-body text-sm text-[#F4EEE3]/65 leading-relaxed">
              Atelier de estética e bem-estar em São José dos Campos. Cuidado facial e corporal
              conduzido como um ritual — um cliente de cada vez.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-body text-[11px] uppercase tracking-[0.22em] text-[#D89A82]">Navegação</p>
            <ul className="mt-4 flex flex-col gap-2.5 font-body text-sm text-[#F4EEE3]/75">
              <li><a href="#manifesto" className="hover:text-[#F4EEE3] transition-colors">Manifesto</a></li>
              <li><a href="#servicos" className="hover:text-[#F4EEE3] transition-colors">Serviços</a></li>
              <li><a href="#processo" className="hover:text-[#F4EEE3] transition-colors">Processo</a></li>
              <li><a href="#ambiente" className="hover:text-[#F4EEE3] transition-colors">Ambiente</a></li>
              <li><a href="#contato" className="hover:text-[#F4EEE3] transition-colors">Contato</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-body text-[11px] uppercase tracking-[0.22em] text-[#D89A82]">Contato</p>
            <ul className="mt-4 flex flex-col gap-3 font-body text-sm text-[#F4EEE3]/75">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#D89A82]" />
                <span>Av. Hiroshima, 93 — Jardim Oriente, São José dos Campos · SP</span>
              </li>
              <li>
                <a href="https://wa.me/5512996161740" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-[#F4EEE3] transition-colors">
                  <MessageCircle size={15} className="shrink-0 text-[#D89A82]" />
                  WhatsApp: (12) 99616-1740
                </a>
              </li>
              <li>
                <a href="tel:+5512996161740" className="flex items-center gap-2.5 hover:text-[#F4EEE3] transition-colors">
                  <Phone size={15} className="shrink-0 text-[#D89A82]" />
                  (12) 99616-1740
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/318106058830766" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-[#F4EEE3] transition-colors">
                  <ExternalLink size={15} className="shrink-0 text-[#D89A82]" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#F4EEE3]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#F4EEE3]/45 text-center sm:text-left">
            © {new Date().getFullYear()} Taís Nogal Estética · Proposta conceitual. Conteúdo sujeito a confirmação.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-body text-xs text-[#F4EEE3]/70 hover:text-[#F4EEE3] transition-colors"
          >
            Voltar ao topo
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F4EEE3]/20 group-hover:border-[#D89A82] transition-colors">
              <ArrowUp size={13} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
