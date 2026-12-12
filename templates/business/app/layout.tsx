import type {Metadata} from "next";
import {business,siteUrl} from "./business";
import "./globals.css";
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:business.name,description:business.description,alternates:{canonical:"/"}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang={business.locale}><body>{children}</body></html>}
