import InquirySection from "./components/InquirySection";
import {pageMetadata} from "./data/seo";
import Filmstrip from "./components/Filmstrip";
import ShareDirectory from "./components/ShareDirectory";
import FAQ from "./components/FAQ";
import UtilityRail from "./components/UtilityRail";
import StructuredData from "./components/StructuredData";
import BusinessDirectory from "./components/BusinessDirectory";
import { businesses } from "./data/businesses";

export default function Home() {
  return <main id="main-content" tabIndex={-1} className="hotel-home"><div className="directory section-wrap">
    <StructuredData data={{"@type":"ItemList",itemListElement:businesses.map((b,i)=>({"@type":"ListItem",position:i+1,name:b.name,url:b.url}))}}/><header className="heading"><p className="directory-eyebrow">Directorio de negocios</p><h1>Calle 82</h1><p>Descubre nuestros negocios y visita sus sitios oficiales.</p><ShareDirectory/></header><Filmstrip photos={businesses.map(b=>({src:b.thumbnail,alt:b.name,title:b.name}))}/>
    <UtilityRail label="Accesos directos" groups={[{label:"Negocios",icon:"↗",items:businesses.map(b=>({label:b.name,value:"Visitar sitio web",href:b.url}))}]}/><BusinessDirectory businesses={businesses}/>
  <InquirySection className="content-section" id="consultas" title="Contacta con un negocio" description="Selecciona el negocio correspondiente para consultar disponibilidad, precios o servicios directamente." items={businesses.map(b=>({title:b.name,description:b.description,href:b.contactUrl ?? b.url,action:b.contactUrl ? "Contacto y horarios" : "Consultar en el sitio oficial",accessibleLabel:"Consultar con "+b.name}))}/><FAQ title="Preguntas frecuentes" items={[{question:"¿Cómo contacto con un negocio?",answer:"Visita su sitio web para consultar sus servicios y opciones de contacto."},{question:"¿Dónde encuentro información sobre los servicios?",answer:"Cada negocio publica su información en su propio sitio web."}]}/></div></main>;
}

export const metadata=pageMetadata("/","Calle 82","Directorio de negocios Calle 82.");
