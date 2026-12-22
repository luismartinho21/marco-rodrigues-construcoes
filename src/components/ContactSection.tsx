import { Phone, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export function ContactSection() {
  const { data } = useSiteData();
  const COMPANY_INFO = data.company;
  return (
    <section id="contactos" className="bg-[#FFFAF7] py-20 sm:py-24 border-t border-[#F5D5C6]/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#FB923C]/35 bg-gradient-to-br from-[#27272A] to-[#18181B] p-8 sm:p-12 shadow-2xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC4899]">
                Solicite um Orçamento
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl">
                Fale diretamente com a nossa equipa
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#F3D0C4]">
                Prefere falar por telefone, WhatsApp ou enviar o seu projeto por e-mail? Estamos
                disponíveis para responder rapidamente em Póvoa de Lanhoso, Braga e Norte de Portugal.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`${COMPANY_INFO.whatsappBase}?text=${encodeURIComponent(
                    'Olá Marco Rodrigues Construções! Gostaria de solicitar um orçamento.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0B0C0E] transition-all hover:brightness-105"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>WhatsApp Direto</span>
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F472B6] to-[#F97316] px-6 py-3.5 text-sm font-bold text-white transition-all hover:brightness-110"
                >
                  <Phone className="h-4 w-4" />
                  <span>Ligar Agora</span>
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <a
                href={COMPANY_INFO.phoneHref}
                className="rounded-2xl border border-white/10 bg-[#111113]/70 p-5 transition-colors hover:border-[#EC4899]/55"
              >
                <Phone className="h-5 w-5 text-[#EC4899]" />
                <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#F3D0C4]/70">
                  Telefone
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#FFFFFF]">
                  {COMPANY_INFO.phoneDisplay}
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="rounded-2xl border border-white/10 bg-[#111113]/70 p-5 transition-colors hover:border-[#EC4899]/55"
              >
                <Mail className="h-5 w-5 text-[#EC4899]" />
                <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#F3D0C4]/70">
                  E-mail
                </div>
                <div className="mt-1 font-display text-sm font-bold text-[#FFFFFF] break-all">
                  {COMPANY_INFO.email}
                </div>
              </a>

              <div className="rounded-2xl border border-white/10 bg-[#111113]/70 p-5">
                <MapPin className="h-5 w-5 text-[#EC4899]" />
                <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#F3D0C4]/70">
                  Sede — Póvoa de Lanhoso
                </div>
                <div className="mt-1 text-sm font-medium text-[#FFF1E8]">
                  {COMPANY_INFO.address}, {COMPANY_INFO.postalCode}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111113]/70 p-5">
                <ShieldCheck className="h-5 w-5 text-[#EC4899]" />
                <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#F3D0C4]/70">
                  Licenciamento
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#FFFFFF]">
                  {COMPANY_INFO.alvara}
                </div>
                <div className="mt-0.5 text-xs text-[#F3D0C4]/70">
                  Empresa de Construção Licenciada
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
