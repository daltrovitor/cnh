// Hello World
"use client";

import { ShieldCheck, X } from "lucide-react";
import { useState } from "react";

export function LockScreen({ onEnter }: { onEnter: () => void }) {
  const [modalContent, setModalContent] = useState<"terms" | "privacy" | null>(null);

  return (
    <main className="screen-in relative flex min-h-dvh w-full flex-col justify-end overflow-hidden bg-slate-900 select-none">
      {/* 1. Imagem no fundo inteiro da tela */}
      <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element -- foto limpa da condutora em tela inteira */}
        <img
          src="/driver-bg-clean.png"
          alt="Condutora no trânsito"
          className="h-full w-full object-cover object-[center_15%]"
        />
        {/* Sombra sutil de profundidade */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
      </div>

      {/* 2. Card inferior mais alto e arredondado sobre a imagem de fundo */}
      <div className="relative z-10 flex w-full flex-col items-center justify-between min-h-[42dvh] rounded-t-[36px] bg-[#f0f0f1] px-7 pt-5 pb-[calc(2rem+env(safe-area-inset-bottom))] font-[family-name:var(--font-poppins)] shadow-[0_-12px_32px_rgba(0,0,0,0.18)]">
        <div className="flex w-full flex-col items-center text-center">
          {/* Logo Oficial: Bandeira do Brasil + CNH do BRASIL */}
          {/* eslint-disable-next-line @next/next/no-img-element -- ícone oficial fornecido pelo usuário */}
          <img
            src="/app-icon-brasil.png"
            alt="CNH do Brasil"
            className="h-[190px] w-auto object-contain mix-blend-multiply"
          />

          {/* Termos de Uso e Política de Privacidade */}
          <p className="mt-2 max-w-[330px] text-[15px] font-light text-slate-800 leading-snug">
            Ao entrar, você concorda com nosso{" "}
            <button
              type="button"
              onClick={() => setModalContent("terms")}
              className="cursor-pointer font-semibold text-[#3a6fd8] underline underline-offset-2"
            >
              Termo de Responsabilidade
            </button>{" "}
            e{" "}
            <button
              type="button"
              onClick={() => setModalContent("privacy")}
              className="cursor-pointer font-semibold text-[#3a6fd8] underline underline-offset-2"
            >
              Política de Privacidade
            </button>
          </p>
        </div>

        <div className="mt-6 w-full max-w-sm">
          <button
            type="button"
            onClick={onEnter}
            className="flex h-14 w-full items-center justify-center rounded-full bg-[#1651c0] px-6 text-[15px] font-medium uppercase text-white shadow-[0_4px_10px_rgba(22,81,192,0.35)] transition-transform active:scale-[0.98] hover:bg-[#1242ab] motion-reduce:transition-none"
          >
            Entrar
          </button>
        </div>
      </div>

      {/* Modal de Termos ou Privacidade */}
      {modalContent && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#154fc9]" />
                <h3 className="text-sm font-bold text-slate-900">
                  {modalContent === "terms"
                    ? "Termo de Responsabilidade"
                    : "Política de Privacidade"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalContent(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-y-auto py-4 text-xs leading-relaxed text-slate-600">
              {modalContent === "terms" ? (
                <div className="flex flex-col gap-2">
                  <p>
                    Para consultar documentos oficiais de trânsito, use os canais do governo.
                  </p>
                  <p>
                    Você é responsável pelos dados que insere e compartilha.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <p>
                    Os dados e as fotos que você insere são armazenados no navegador deste aparelho.
                  </p>
                  <p>
                    A tela de entrada pode ser aberta por quem tem acesso ao app neste aparelho.
                  </p>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setModalContent(null)}
              className="mt-2 h-10 w-full rounded-xl bg-[#154fc9] text-xs font-bold text-white transition-transform active:scale-95"
            >
              Concordar e fechar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
