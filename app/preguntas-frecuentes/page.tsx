import FAQ from "../components/FAQ";

export const metadata={title:"Preguntas frecuentes"};
export default function Page(){return <main id="main-content" tabIndex={-1} className="section-wrap content-section"><h1>Preguntas frecuentes</h1><FAQ title="Preguntas frecuentes" items={[{question:"¿Cómo contacto con un negocio?",answer:"Visita su sitio web para consultar sus servicios y opciones de contacto."},{question:"¿Dónde encuentro información sobre los servicios?",answer:"Cada negocio publica su información en su propio sitio web."}]}/></main>}
