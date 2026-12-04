// Hello World
"use client";

import type { Profile } from "@/lib/profile";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const CNH_CONSULTATION_URL = "https://www.gov.br/pt-br/servicos/validar-cnh";

/**
 * Verifica se a documentação está completa para exibição na CNH Oficial.
 * Conforme exigência estrita: se não tiver a informação completa, deixa em branco
 * a documentação. Com ela completa, aí vai aparecer o documento com as coisas por cima.
 */
export function isDocumentationComplete(profile: Profile): boolean {
  return Boolean(
    profile.name && profile.name.trim().length > 0 &&
    profile.cpf && profile.cpf.trim().length > 0 &&
    profile.registerNumber && profile.registerNumber.trim().length > 0
  );
}

/** Template 692×955 px: converte coordenadas em pixels para porcentagens do documento */
const DOC_W = 692;
const DOC_H = 955;
const px = (x0: number, x1: number, y0: number, y1: number): React.CSSProperties => ({
  left: `${(x0 / DOC_W) * 100}%`,
  width: `${((x1 - x0) / DOC_W) * 100}%`,
  top: `${(y0 / DOC_H) * 100}%`,
  height: `${((y1 - y0) / DOC_H) * 100}%`,
});

// Cor verde exata do papel atrás dos dados
const DOC_GREEN = "#eaf5ee";
// Esfumaça a borda das máscaras para a emenda com o papel não parecer um corte
const FEATHER = `0 0 3px 2px ${DOC_GREEN}`;
// Tipografia do documento: Arial bold, caixa alta
const DATA_FONT: React.CSSProperties = {
  fontFamily: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
  fontWeight: 700,
  fontSize: "2.35cqw",
  lineHeight: 1,
  letterSpacing: "0",
};
// Tons de tinta amostrados do documento original
const INK_DARK = "#343a36";
const INK_RED = "#b2464a";

/** Títulos dos campos redesenhados sobre o template: [texto, x0, x1, y0, y1] em pixels (692×955) */
const LABELS: ReadonlyArray<readonly [string, number, number, number, number]> = [
  ["2 E 1 NOME E SOBRENOME", 511, 521, 179, 327],
  ["1ª HABILITAÇÃO", 511, 522, 790, 882],
  ["3 DATA, LOCAL E UF DE NASCIMENTO", 453, 464, 443, 651],
  ["4A DATA EMISSÃO", 395, 406, 443, 548],
  ["4B VALIDADE", 396, 407, 620, 698],
  ["4C DOC IDENTIDADE / ÓRG EMISSOR / UF", 337, 348, 443, 672],
  ["4D CPF", 280, 291, 448, 488],
  ["5 Nº REGISTRO", 280, 291, 643, 726],
  ["9 CAT HAB", 280, 291, 810, 883],
  ["NACIONALIDADE", 223, 234, 443, 542],
  ["FILIAÇÃO", 163, 176, 450, 501],
  ["7 ASSINATURA DO PORTADOR", 14, 27, 207, 373],
];

type VerticalField = {
  key: string;
  /** Máscara em pixels do template: x0, x1, y0, y1 (medidos com sharp sobre o texto original) */
  box: [number, number, number, number];
  value: string;
  red?: boolean;
  center?: boolean;
};

/**
 * Frente da CNH Oficial Brasileira (Modelo 2022+) — vertical, proporção exata do template
 * (692×955). Todas as posições foram medidas pixel a pixel sobre public/cnh-template-vertical.png;
 * cada máscara cobre apenas o valor original (sem invadir bordas ou rótulos) e o texto novo
 * é escrito na mesma fonte, peso e tamanho da impressão, lido de cima para baixo.
 * Se a documentação não estiver completa, os campos ficam em branco.
 */
export function CnhCardFront({ profile }: { profile: Profile }) {
  const isComplete = isDocumentationComplete(profile);

  const affiliationParts = profile.affiliation
    ? profile.affiliation.split(/\s*[/|\n]\s*/)
    : [];

  const birthText = [profile.birthDate, profile.birthPlace].filter(Boolean).join(", ");

  const fields: VerticalField[] = [
    { key: "name", box: [483, 503, 170, 455], value: profile.name.toUpperCase() },
    { key: "firstLicense", box: [483, 503, 790, 892], value: profile.firstLicenseDate ?? "" },
    { key: "birth", box: [421, 447, 443, 750], value: birthText.toUpperCase() },
    { key: "issue", box: [367, 387, 444, 548], value: profile.issueDate ?? "" },
    { key: "valid", box: [368, 386, 618, 724], value: profile.validUntil ?? "", red: true },
    { key: "rg", box: [310, 329, 444, 660], value: (profile.rg ?? "").toUpperCase() },
    { key: "cpf", box: [252, 271, 444, 572], value: profile.cpf },
    { key: "register", box: [253, 271, 638, 755], value: profile.registerNumber, red: true },
    { key: "catHab", box: [253, 272, 816, 862], value: (profile.category ?? "").toUpperCase(), red: true },
    { key: "nationality", box: [195, 214, 444, 590], value: (profile.nationality ?? "").toUpperCase() },
    { key: "father", box: [138, 157, 442, 720], value: (affiliationParts[0] ?? "").toUpperCase() },
    { key: "mother", box: [75, 95, 442, 740], value: (affiliationParts[1] ?? "").toUpperCase() },
  ];

  // Altura da faixa da foto/assinatura (y 164→416) expressa em cqw para girar a imagem sem distorcer
  const bandHeightCqw = ((416 - 164) / DOC_W) * 100;

  return (
    <article
      aria-label="Prévia da frente da habilitação"
      className="relative select-none overflow-hidden rounded-md shadow-[0_12px_32px_-10px_rgba(20,83,45,0.3)] border border-[#1b3d2b]/30 bg-[#eaf5ee] w-full aspect-[692/955] max-w-[345px] [container-type:inline-size]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cnh-template-vertical.png"
        alt="Modelo Oficial da CNH Brasileira"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full pointer-events-none"
        draggable={false}
      />

      <span className="absolute top-0 left-0 z-30 rounded-br-md bg-amber-100 px-2 py-1 text-[10px] font-bold text-amber-950">
        PRÉVIA · SEM VALIDADE
      </span>

      {/* Nº do espelho (horizontal, canto superior esquerdo) */}
      <div
        className="absolute z-10 flex items-center overflow-hidden"
        style={{ ...px(28, 296, 72, 116), backgroundColor: DOC_GREEN, boxShadow: FEATHER }}
      >
        {isComplete && profile.formNumber ? (
          <span
            className="whitespace-nowrap text-[#222]"
            style={{ fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: "5.6cqw", letterSpacing: "0.04em", paddingLeft: "0.6cqw" }}
          >
            {profile.formNumber}
          </span>
        ) : null}
      </div>

      {/* Foto do condutor — cobre toda a foto original, cabeça para a direita */}
      <div
        className="absolute z-10 overflow-hidden"
        style={{ ...px(106, 452, 164, 416), backgroundColor: DOC_GREEN, boxShadow: FEATHER }}
      >
        {isComplete && profile.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.photo}
            alt={`Foto de ${profile.name || "Condutor"}`}
            className="absolute left-1/2 top-1/2 max-w-none object-cover"
            style={{
              width: `${bandHeightCqw}cqw`,
              height: `${((452 - 106) / DOC_W) * 100}cqw`,
              transform: "translate(-50%, -50%) rotate(90deg)",
            }}
          />
        ) : null}
      </div>

      {/* Assinatura do portador — área branca */}
      <div className="absolute z-10 overflow-hidden bg-white" style={{ ...px(37, 106, 164, 416), boxShadow: "0 0 3px 1px #ffffff" }}>
        {isComplete && profile.signature ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.signature}
            alt="Assinatura do Portador"
            className="absolute left-1/2 top-1/2 max-w-none object-contain"
            style={{
              width: `${bandHeightCqw}cqw`,
              height: `${((106 - 37) / DOC_W) * 100}cqw`,
              transform: "translate(-50%, -50%) rotate(90deg)",
            }}
          />
        ) : null}
      </div>

      {/* Campos de dados (texto lido de cima para baixo, topo das letras para a direita) */}
      {fields.map(({ key, box, value, red, center }) => (
        <div
          key={key}
          className={`absolute z-10 flex items-center overflow-hidden [writing-mode:vertical-rl] ${center ? "justify-center" : "justify-start"}`}
          style={{ ...px(...box), backgroundColor: DOC_GREEN, boxShadow: FEATHER, paddingTop: "0.3cqw" }}
        >
          {(isComplete || key === "nationality") && value ? (
            <span
              className={key === "nationality" ? "max-h-full truncate" : "whitespace-nowrap"}
              title={key === "nationality" ? value : undefined}
              style={{ ...DATA_FONT, color: red ? INK_RED : INK_DARK }}
            >
              {value}
            </span>
          ) : null}
        </div>
      ))}

      {/* Títulos dos campos: máscara + texto em caixa alta e negrito, mesma tipografia dos dados */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        viewBox={`0 0 ${DOC_W} ${DOC_H}`}
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="feather" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1" />
          </filter>
        </defs>
        {LABELS.map(([text, x0, x1, y0, y1]) => (
          <g key={text}>
            {/* franja externa esfumada + núcleo sólido que cobre todo o texto original */}
            <rect x={x0 - 2.5} y={y0 - 2.5} width={x1 - x0 + 5} height={y1 - y0 + 17} fill={DOC_GREEN} filter="url(#feather)" />
            <rect x={x0 - 1.5} y={y0 - 1.5} width={x1 - x0 + 3} height={y1 - y0 + 14} fill={DOC_GREEN} />
            <text
              transform={`translate(${(x0 + x1) / 2 - 3.2} ${y0}) rotate(90)`}
              textLength={y1 - y0}
              lengthAdjust="spacingAndGlyphs"
              fill={INK_DARK}
              style={{ fontFamily: "Arial, 'Helvetica Neue', Helvetica, sans-serif", fontWeight: 700, fontSize: 9.6 }}
            >
              {text}
            </text>
          </g>
        ))}
      </svg>
    </article>
  );
}

/** Verso da CNH oficial brasileira com tabela de categorias e observações */
export function CnhCardBack({ profile }: { profile: Profile }) {
  const isComplete = isDocumentationComplete(profile);
  const catUpper = profile.category ? profile.category.toUpperCase() : "";

  const isA = isComplete && catUpper.includes("A");
  const isB = isComplete && catUpper.includes("B");
  const isC = isComplete && catUpper.includes("C");
  const isD = isComplete && catUpper.includes("D");
  const isE = isComplete && catUpper.includes("E");

  const categories = [
    { cat: "A", name: "Motocicletas e triciclos", active: isA },
    { cat: "B", name: "Automóveis até 3.500 kg", active: isB },
    { cat: "C", name: "Veículos de carga > 3.500 kg", active: isC },
    { cat: "D", name: "Passageiros > 8 lugares", active: isD },
    { cat: "E", name: "Articulados / Unidade acoplada", active: isE },
    { cat: "ACC", name: "Ciclomotores até 50cc", active: false },
  ];

  return (
    <article
      aria-label="Prévia do verso da habilitação"
      className="relative flex h-[485px] w-[345px] max-w-full flex-col justify-between overflow-hidden rounded-md border border-[#1b3d2b] bg-[#edf5ee] p-3 shadow-[0_12px_32px_-10px_rgba(20,83,45,0.3)] select-none text-slate-900"
      style={{
        backgroundImage: `
          radial-gradient(#b0d7b7 0.75px, transparent 0.75px),
          repeating-linear-gradient(45deg, rgba(162,212,173,0.12) 0px, rgba(162,212,173,0.12) 2px, transparent 2px, transparent 8px),
          linear-gradient(135deg, #f7faf7 0%, #eaf4eb 45%, #dcf0de 100%)
        `,
        backgroundSize: "6px 6px, 12px 12px, 100% 100%",
      }}
    >
      {/* Topo do Verso */}
      <div className="flex items-center justify-between border-b border-[#2b533d]/40 pb-1.5">
        <span className="text-[9px] font-black tracking-wider text-[#111914] uppercase">
          CATEGORIAS INFORMADAS
        </span>
        <span className="text-[8.5px] font-bold text-emerald-900">
          PRÉVIA · SEM VALIDADE
        </span>
      </div>

      {/* Tabela de Categorias Autêntica */}
      <div className="grid grid-cols-1 gap-1.5 py-1">
        {categories.map(({ cat, name, active }) => (
          <div
            key={cat}
            className={`flex items-center justify-between rounded-[3px] border px-2.5 py-1.5 ${
              active
                ? "border-emerald-800 bg-emerald-900 text-white font-bold"
                : "border-[#2b533d]/30 bg-white/70 text-slate-800"
            }`}
          >
            <span className="font-mono text-[11px] font-black">{cat}</span>
            <span className="text-[9px] truncate max-w-[170px]">{name}</span>
            <span className="text-[9px] font-black">{active ? "SIM" : "NÃO"}</span>
          </div>
        ))}
      </div>

      {/* Observações e Emissão */}
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-col justify-between rounded-[3px] border border-[#2b533d] bg-white/85 px-1.5 py-0.5 shadow-xs">
          <span className="text-[7px] font-bold uppercase tracking-tight text-[#1e4632] leading-none">
            12 OBSERVAÇÕES
          </span>
          <span className="truncate text-[9.5px] font-black uppercase text-slate-950 leading-tight min-h-[14px]">
            {isComplete && profile.observations ? profile.observations : "\u00A0"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="flex flex-col justify-between rounded-[3px] border border-[#2b533d] bg-white/85 px-1.5 py-0.5 shadow-xs">
            <span className="text-[7px] font-bold uppercase tracking-tight text-[#1e4632] leading-none">
              LOCAL DE EMISSÃO
            </span>
            <span className="truncate text-[9.5px] font-black uppercase text-slate-950 leading-tight min-h-[14px]">
              {isComplete && profile.birthPlace ? profile.birthPlace : "\u00A0"}
            </span>
          </div>
          <div className="flex flex-col justify-between rounded-[3px] border border-[#2b533d] bg-white/85 px-1.5 py-0.5 shadow-xs">
            <span className="text-[7px] font-bold uppercase tracking-tight text-[#1e4632] leading-none">
              ÓRGÃO EMISSOR
            </span>
            <span className="truncate text-[9.5px] font-black uppercase text-slate-950 leading-tight min-h-[14px]">
              {isComplete && profile.state ? `DETRAN-${profile.state}` : "\u00A0"}
            </span>
          </div>
        </div>
      </div>

      {/* Faixa MRZ (Machine Readable Zone) do Verso Oficial */}
      <div className="mt-1 rounded-[3px] bg-white/90 p-1.5 font-mono text-[8px] font-bold tracking-widest text-slate-700 leading-tight">
        <div>{isComplete ? `I<BRA${profile.formNumber || "0000000000"}<<<<<<<<<<<<<<<` : "\u00A0"}</div>
        <div className="mt-0.5">{isComplete ? `0000000M0000000BRA<<<<<<<<<<<${profile.registerNumber?.slice(-1) || "0"}` : "\u00A0"}</div>
      </div>
    </article>
  );
}

export function CnhConsultationQrSlide() {
  return (
    <article
      aria-labelledby="cnh-qr-title"
      className="flex min-h-[435px] w-full max-w-[345px] flex-col items-center justify-center gap-5 rounded-2xl bg-[#19234e] px-5 py-6 text-center text-white shadow-md"
    >
      <div>
        <h2 id="cnh-qr-title" className="text-xl font-bold">Consultar no gov.br</h2>
        <p className="mt-1 text-sm text-slate-200">Aponte a câmera de outro aparelho.</p>
      </div>

      <Image
        src="/qr-consulta-cnh.png"
        alt="QR Code para abrir o serviço de validação da CNH no gov.br"
        width={492}
        height={492}
        unoptimized
        draggable={false}
        className="aspect-square h-auto w-full max-w-[246px] rounded-lg bg-white [image-rendering:pixelated]"
      />

      <a
        href={CNH_CONSULTATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-[#19234e] hover:bg-slate-100 focus-visible:outline-white"
      >
        Abrir consulta oficial
        <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </article>
  );
}

/** Slide com Dados Cadastrais Detalhados */
export function CnhDetailsSlide({ profile }: { profile: Profile }) {
  return (
    <article
      aria-label="Dados completos da habilitação"
      className="relative flex h-[485px] w-[345px] max-w-full mx-auto flex-col justify-between overflow-hidden rounded-md border border-slate-200 bg-white p-5 shadow-[0_12px_32px_-12px_rgba(20,83,45,0.25)] select-none text-slate-800"
    >
      <div className="border-b border-slate-100 pb-2">
        <h3 className="text-sm font-bold text-[#19234e] uppercase">
          Dados do condutor
        </h3>
        <p className="text-[10.5px] text-slate-500">Dados locais da prévia</p>
      </div>

      <div className="flex flex-col gap-2.5 py-2 text-xs">
        <div className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
          <span className="text-slate-500">Nome:</span>
          <span className="min-w-0 break-words text-right font-bold">{profile.name || "—"}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1.5">
          <span className="text-slate-500">CPF:</span>
          <span className="font-mono font-bold">{profile.cpf || "—"}</span>
        </div>
        <div className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
          <span className="text-slate-500">Nacionalidade:</span>
          <span className="min-w-0 break-words text-right font-bold">{profile.nationality || "—"}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1.5">
          <span className="text-slate-500">RG / UF:</span>
          <span className="font-bold">{profile.rg || "—"}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1.5">
          <span className="text-slate-500">Nº Registro:</span>
          <span className="font-mono font-bold">{profile.registerNumber || "—"}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1.5">
          <span className="text-slate-500">Categoria:</span>
          <span className="font-black text-emerald-800">{profile.category || "—"}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1.5">
          <span className="text-slate-500">Validade CNH:</span>
          <span className="font-bold text-emerald-700">{profile.validUntil || "—"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Preenchimento:</span>
          <span className="font-bold text-slate-700">
            {isDocumentationComplete(profile) ? "DADOS PREENCHIDOS" : "PENDENTE"}
          </span>
        </div>
      </div>

      <div className="rounded-md bg-emerald-50 p-2 text-center text-[10.5px] text-emerald-800 font-medium">
        Prévia sem validade oficial
      </div>
    </article>
  );
}
