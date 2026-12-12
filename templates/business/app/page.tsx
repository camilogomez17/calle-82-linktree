import FAQ from "./components/FAQ";
import Filmstrip from "./components/Filmstrip";
import StarterMap from "./components/StarterMap";
import InquirySection from "./components/InquirySection";
import {business} from "./business";
export default function Home(){return <><header><strong>{business.name}</strong><nav aria-label="Main navigation"><a href="#services">Services</a><a href="#contact">Contact</a></nav></header><main><section><h1>{business.name}</h1><p>{business.description}</p></section><Filmstrip photos={business.photos} english/><section id="services"><h2>Services</h2><div className="grid">{business.services.map(s=><article key={s.title}><h3>{s.title}</h3><p>{s.description}</p></article>)}</div></section><section id="contact"><h2>Contact</h2><p>{business.address}</p>{business.phone&&<a href={"tel:"+business.phone}>Call us</a>}</section>{business.faq.length>0&&<FAQ title="Frequently asked questions" items={business.faq}/>}<StarterMap/>{business.phone&&<InquirySection id="inquiries" title="Inquiries" description="Contact us for more information." items={[{title:"Call us",href:"tel:"+business.phone,action:"Call"}]}/>}</main><footer>{business.name}</footer></>}
