import BusinessDirectory from "../components/BusinessDirectory";
import {businesses} from "../data/businesses";
export const metadata={title:"Negocios"};
export default function Page(){return <main className="section-wrap content-section"><h1>Negocios</h1><BusinessDirectory businesses={businesses}/></main>}
