import {pageMetadata} from "./data/seo";
import Filmstrip from "./components/Filmstrip";
import ShareDirectory from "./components/ShareDirectory";
import FAQ from "./components/FAQ";
import UtilityRail from "./components/UtilityRail";
import StructuredData from "./components/StructuredData";
import BusinessDirectory from "./components/BusinessDirectory";
import { businesses } from "./data/businesses";

export default function Home() {
  return <main className="hotel-home"><Filmstrip photos={businesses.map(b=>({src:b.thumbnail,alt:b.name,title:b.name}))}/><div className="directory section-wrap">
    <StructuredData data={{"@type":"ItemList",itemListElement:businesses.map((b,i)=>({"@type":"ListItem",position:i+1,name:b.name,url:b.url}))}}/><header className="heading"><h1>Calle 82</h1><p>Directorio de negocios</p><p>Descubre nuestros negocios y visita sus sitios oficiales.</p><ShareDirectory/></header>
    <UtilityRail label="Accesos directos" groups={[{label:"Negocios",icon:"↗",items:businesses.map(b=>({label:b.name,value:"Visitar sitio web",href:b.url}))}]}/><BusinessDirectory businesses={businesses}/>
  <section className="content-section" id="consultas" aria-labelledby="contact-directory-title"><h2 id="contact-directory-title">Contacta con un negocio</h2><p>Selecciona el negocio correspondiente para consultar disponibilidad, precios o servicios directamente.</p><div className="page-actions">{businesses.map(b=><div key={b.url}><h3>{b.name}</h3><p>{b.description}</p><a href={b.url}>Consultar en el sitio oficial</a></div>)}</div></section><FAQ title="Preguntas frecuentes" items={[{question:"¿Cómo contacto con un negocio?",answer:"Visita su sitio web para consultar sus servicios y opciones de contacto."},{question:"¿Dónde encuentro información sobre los servicios?",answer:"Cada negocio publica su información en su propio sitio web."}]}/></div></main>;
}

export const metadata=pageMetadata("/","Calle 82","Directorio de negocios Calle 82.");
