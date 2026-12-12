import type {Metadata} from "next";
import {business,siteUrl} from "./business";
import "./globals.css";
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:business.name,description:business.description,openGraph:{title:business.name,description:business.description,type:"website",siteName:business.name},twitter:{card:"summary",title:business.name,description:business.description}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang={business.locale}><body style={{"--accent":business.accent} as React.CSSProperties}>{children}</body></html>}
