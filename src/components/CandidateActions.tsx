import { Check, Copy, Image as ImageIcon, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";

type Variant = "hero" | "footer" | "sticky";

function getShareUrl() {
  return new URL("/meuscandidatos/", window.location.origin).toString();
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
      <aside className="mobile-ballot-bar" aria-label="Ações rápidas">
        <span><small>Estadual</small><strong>13999</strong></span>
        <span><small>Federal</small><strong>4077</strong></span>
        <button type="button" onClick={shareWithImage} aria-label="Compartilhar candidatos com imagem"><Share2 size={19} /></button>
        <span className="sr-only" aria-live="polite">{feedback}</span>
      </aside>
    );
  }

  return (
    <div className={`candidate-actions candidate-actions-${variant}`}>
      <button type="button" onClick={copyNumbers}>
        {feedback === "Números copiados" ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />}
        {feedback === "Números copiados" ? "Números copiados" : "Copiar números"}
      </button>
      <button type="button" onClick={shareOnWhatsApp}><MessageCircle aria-hidden="true" size={18} /> WhatsApp</button>
      <button type="button" onClick={shareWithImage}><ImageIcon aria-hidden="true" size={18} /> Compartilhar imagem</button>
      <span className="sr-only" aria-live="polite">{feedback}</span>
    </div>
  );
}
