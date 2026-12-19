"use client";
import {useState} from "react";
import BusinessCard, {type BusinessCardProps} from "./BusinessCard";

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default function BusinessDirectory({businesses}: {businesses: BusinessCardProps[]}) {
  const [query, setQuery] = useState("");
  const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const results = businesses.filter(business => {
    const text = normalize(business.name + " " + business.description);
    return terms.every(term => text.includes(term));
  });

  return (
    <section id="negocios" aria-label="Negocios">
      <label className="directory-search">
        Buscar un negocio
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Nombre o servicio" />
      </label>
      <p className="directory-count" aria-live="polite">{results.length} {results.length === 1 ? "negocio" : "negocios"}</p>
      <ul className="businesses">{results.map(business => <li key={business.url}><BusinessCard {...business}/></li>)}</ul>
      {!results.length && <div className="directory-empty">
        <p>No se encontraron negocios. Prueba con otro nombre o servicio.</p>
        <button type="button" onClick={() => setQuery("")}>Ver todos los negocios</button>
      </div>}
    </section>
  );
}
