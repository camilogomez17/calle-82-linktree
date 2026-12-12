import PolicyTabs from "../components/PolicyTabs";
import {pageMetadata} from "../data/seo";
export const metadata=pageMetadata("/politicas","Políticas","Información y condiciones del directorio Calle 82.");
export default function Page(){return <main className="section-wrap content-section"><h1>Políticas</h1><PolicyTabs items={[{title:"Directorio",body:"Cada negocio administra sus propios servicios, precios y condiciones."},{title:"Enlaces externos",body:"Consulta las condiciones y políticas de privacidad de cada sitio externo."}]}/></main>}
