// Hello World
"use client";

import { CalendarDays, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Profile } from "@/lib/profile";
import { ScreenHeader } from "./ScreenHeader";
import { CnhCardFront, CnhCardBack, CnhConsultationQrSlide, CnhDetailsSlide } from "./CnhCard";
import { IconCnhHistorico } from "./BrasaoRepublica";

const SLIDES = [
  { id: "frente", label: "Frente" },
  { id: "verso", label: "Verso" },
  { id: "qrcode", label: "QR Code" },
  { id: "detalhes", label: "Dados" },
] as const;

const SLIDE_CLASS = "flex w-full shrink-0 snap-center items-center justify-center px-5 py-2";

export function CardScreen({
  profile,
  onBack,
}: {
  profile: Profile;
  onBack: () => void;
  onSave?: (profile: Profile) => boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);

  const place = profile.birthPlace.trim().toLocaleUpperCase("pt-BR");
  const placeWithUf = /^(.+?)\s*[-–—/,]\s*([A-Z]{2})$/.exec(place);
  const city = placeWithUf?.[1]?.trim() ?? place;
  const uf = placeWithUf?.[2] ?? profile.state.trim().toLocaleUpperCase("pt-BR");
  const location = city && uf ? `${city} / ${uf}` : city;

  function handleScroll() {
    const track = trackRef.current;
    if (!track?.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActive(Math.max(0, Math.min(SLIDES.length - 1, index)));
  }

  function goTo(index: number) {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: index * track.clientWidth });
  }

  return (
    <div className="screen-in flex min-h-dvh flex-col bg-[#f5f6fa] select-none">
      <ScreenHeader
        title="HABILITAÇÃO"
        subtitle={profile.name.toLocaleUpperCase("pt-BR")}
        subtitleLocation={location}
        onBack={onBack}
      />

      <main className="flex flex-1 flex-col pb-6">
        <p className="bg-amber-50 px-4 py-2 text-center text-xs font-semibold text-amber-950">
          Prévia editável · sem validade oficial
        </p>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-1 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth"
          role="region"
          aria-label="Prévia da habilitação"
          aria-roledescription="carrossel"
        >
          <div className={SLIDE_CLASS}>
            <CnhCardFront profile={profile} />
          </div>
          <div className={SLIDE_CLASS}>
            <CnhCardBack profile={profile} />
          </div>
          <div className={SLIDE_CLASS} inert={active !== 2}>
            <CnhConsultationQrSlide />
          </div>
          <div className={SLIDE_CLASS}>
            <CnhDetailsSlide profile={profile} />
          </div>
        </div>

        <div
          role="group"
          aria-label="Páginas da habilitação"
          className="mx-5 grid grid-cols-4 gap-1 rounded-xl bg-slate-200/70 p-1"
        >
          {SLIDES.map(({ id, label }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === i}
              onClick={() => goTo(i)}
              className={`min-h-11 rounded-lg px-1 text-xs font-bold transition-colors ${
                active === i ? "bg-[#19234e] text-white" : "text-slate-700 hover:bg-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Botão Único Inferior Oficial exato da Imagem 4 */}
        <div className="mt-auto flex flex-col px-4 pt-4">
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="flex h-14 w-full items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white px-4 text-left shadow-sm transition-transform hover:bg-slate-50 active:scale-[0.99] cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#19234e]/10 text-[#19234e]">
              <IconCnhHistorico className="h-5 w-5 text-[#19234e]" />
            </span>
            <span className="flex-1 text-sm font-bold text-[#19234e]">
              Histórico de emissões da CNH
            </span>
          </button>
        </div>
      </main>

      {/* Modal Histórico de Emissões */}
      {historyOpen && (
        <div
          className="fixed inset-0 z-30 flex items-end sm:items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Histórico de emissões"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-slate-600" />
                <h3 className="text-sm font-bold text-[#19234e]">Histórico de Emissões</h3>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex flex-col gap-3 text-xs">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">1ª Emissão CNH:</span>
                <span className="font-bold text-slate-800">{profile.firstLicenseDate || "—"}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">Data de Emissão Atual:</span>
                <span className="font-bold text-slate-800">{profile.issueDate || "—"}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">Validade Atual:</span>
                <span className="font-bold text-emerald-700">{profile.validUntil || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <span className="font-bold text-slate-700">
                  {profile.name ? "DADOS LOCAIS" : "PENDENTE"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
