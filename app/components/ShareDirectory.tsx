"use client";
import {useState} from "react";
export default function ShareDirectory(){const [status,setStatus]=useState("");async function share(){try{if(navigator.share){await navigator.share({title:"Calle 82",url:window.location.href});}else{await navigator.clipboard.writeText(window.location.href);setStatus("Enlace copiado");}}catch{setStatus("Puedes copiar el enlace desde tu navegador.");}}return <div className="share-directory"><button type="button" onClick={share}>Compartir directorio ↗</button><p role="status">{status}</p></div>;}
