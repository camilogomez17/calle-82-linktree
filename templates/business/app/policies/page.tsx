import Link from "next/link";
import {business} from "../business";
import {notFound} from "next/navigation";
export const metadata={title:"Policies",alternates:{canonical:"/policies"}};
export default function Policies(){if(!business.policies.length)notFound();return <main><Link href="/">Home</Link><h1>Policies</h1>{business.policies.map(p=><section key={p.title}><h2>{p.title}</h2><p style={{whiteSpace:"pre-wrap"}}>{p.body}</p></section>)}</main>}
