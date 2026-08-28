import { Check, Copy, Image as ImageIcon, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";

type Variant = "hero" | "footer" | "sticky";

const actionButtonClass = "inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-[9px] rounded-full border border-ink bg-transparent px-[17px] text-[13px] font-extrabold text-ink first:bg-ink first:text-cream active:translate-y-px hover:border-blue hover:bg-blue hover:text-cream max-lg:min-h-12 max-lg:min-w-0 max-lg:flex-[1_1_145px] max-sm:w-full";

function getShareUrl() {
  return new URL("/meuscandidatos", window.location.origin).toString();
}

function getMessage(url: string) {
  return `Minhas escolhas para 2026:

- Ilo Neto 13999 para Deputado Estadual
- Tainah Marinho 4077 para Deputada Federal

Acesse: ${url}`;
}

function getWhatsAppMessage(url: string) {
  return `*Minhas escolhas para 2026:*

• *Ilo Neto 13999* para Deputado Estadual
• *Tainah Marinho 4077* para Deputada Federal

🔗 *Acesse:* ${url}`;
}

export function CandidateActions({ variant }: { variant: Variant }) {
  const [feedback, setFeedback] = useState("");

  function showFeedback(value: string) {
    setFeedback(value);
    window.setTimeout(() => setFeedback(""), 2200);
  }

  async function copyNumbers() {
    await navigator.clipboard.writeText("Ilo Neto 13999 · Tainah Marinho 4077");
    showFeedback("Números copiados");
  }

  function shareOnWhatsApp() {
    const url = `https://wa.me/?text=${encodeURIComponent(getWhatsAppMessage(getShareUrl()))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function fallbackToText(message: string) {
    if (navigator.share) {
      await navigator.share({ title: "Meus candidatos para 2026", text: message });
      return;
    }
    await navigator.clipboard.writeText(message);
    showFeedback("Mensagem copiada");
  }

  async function shareWithImage() {
    const message = getMessage(getShareUrl());
    try {
      const response = await fetch("/og-candidatos.jpg", { cache: "force-cache" });
      if (!response.ok) throw new Error("Imagem indisponível");
      const blob = await response.blob();
      if (blob.type !== "image/jpeg") throw new Error("Formato de imagem incompatível");
      const image = new File([blob], "escolhas-professor-auricelio.jpg", { type: "image/jpeg", lastModified: Date.now() });

      if (navigator.share && navigator.canShare?.({ files: [image] })) {
        await navigator.share({ title: "Meus candidatos para 2026", text: message, files: [image] });
        return;
      }
      await fallbackToText(message);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await fallbackToText(message);
      } catch (fallbackError) {
        if (!(fallbackError instanceof DOMException && fallbackError.name === "AbortError")) {
          showFeedback("Não foi possível compartilhar");
        }
      }
    }
  }

  if (variant === "sticky") {
    return (
      <aside className="fixed right-3 bottom-[max(10px,env(safe-area-inset-bottom))] left-3 z-20 hidden min-h-[62px] grid-cols-[1fr_1fr_48px] items-center rounded-[14px] bg-[#0d2028] py-[7px] pr-2 pl-4 text-cream shadow-[0_5px_8px_rgba(0,0,0,.2)] max-lg:grid" aria-label="Ações rápidas">
        <span className="flex flex-col"><small className="text-[10px] tracking-[.06em] text-white/75 uppercase">Estadual</small><strong className="font-display text-xl font-normal">13999</strong></span>
        <span className="flex flex-col"><small className="text-[10px] tracking-[.06em] text-white/75 uppercase">Federal</small><strong className="font-display text-xl font-normal">4077</strong></span>
        <button className="grid size-12 place-items-center rounded-full border-0 bg-gold text-ink" type="button" onClick={shareWithImage} aria-label="Compartilhar candidatos com imagem"><Share2 size={19} /></button>
        <span className="sr-only" aria-live="polite">{feedback}</span>
      </aside>
    );
  }

  return (
    <div className={`min-w-0 gap-2.5 ${variant === "hero" ? "mt-[26px] flex flex-wrap max-lg:mt-5 max-sm:grid max-sm:grid-cols-1" : "mt-0 flex flex-wrap max-lg:hidden"}`}>
      <button className={actionButtonClass} type="button" onClick={copyNumbers}>
        {feedback === "Números copiados" ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />}
        {feedback === "Números copiados" ? "Números copiados" : "Copiar números"}
      </button>
      <button className={actionButtonClass} type="button" onClick={shareOnWhatsApp}><MessageCircle aria-hidden="true" size={18} /> WhatsApp</button>
      <button className={`${actionButtonClass}${variant === "hero" ? " max-lg:hidden" : ""}`} type="button" onClick={shareWithImage}><ImageIcon aria-hidden="true" size={18} /> Compartilhar imagem</button>
      <span className="sr-only" aria-live="polite">{feedback}</span>
    </div>
  );
}
