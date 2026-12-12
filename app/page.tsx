import BusinessCard from "./components/BusinessCard";
import { businesses } from "./data/businesses";

export default function Home() {
  return <main className="directory">
    <header className="heading"><h1>Calle 82</h1><p>Directorio de negocios</p><p>Descubre nuestros negocios y visita sus sitios oficiales.</p></header>
    <nav aria-label="Sitios de los negocios"><ul className="businesses">{businesses.map(business => <li key={business.url}><BusinessCard {...business} /></li>)}</ul></nav>
  </main>;
}
