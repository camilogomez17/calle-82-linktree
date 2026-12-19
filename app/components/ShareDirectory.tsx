"use client";
import {useState} from "react";
import {siteUrl} from "../data/site-url";

export default function ShareDirectory() {
  const [status, setStatus] = useState("");
  const url = siteUrl + "/";

  async function share() {
    setStatus("");
    try {
      if (navigator.share) {
        await navigator.share({title: "Calle 82", url});
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setStatus("Enlace copiado");
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
    setStatus("Copia el enlace del directorio:");
  }

  return <div className="share-directory">
    <button type="button" onClick={share}>Compartir directorio ↗</button>
    <p role="status">{status}</p>
    {status === "Copia el enlace del directorio:" && <input className="share-fallback" aria-label="Enlace del directorio" readOnly value={url} onFocus={e => e.currentTarget.select()}/>}
  </div>;
}
