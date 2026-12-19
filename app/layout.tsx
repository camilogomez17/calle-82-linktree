import {siteMetadata} from "./data/seo";
import {SiteHeader,SiteFooter} from "./components/SiteChrome";
import type { Metadata } from "next";
import "./globals.css";
import "./site-chrome.css";
import "./responsive.css";

export const metadata: Metadata = {
  ...siteMetadata,
  title: "Calle 82 | Directorio",
  description: "Visita los sitios oficiales de Hotel BlueThree Chancay, Calle 82 Nails & Beauty Spa y Golden Tree Jewelry.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body id="top"><a className="skip-link" href="#main-content">Saltar al contenido</a><SiteHeader/>{children}<SiteFooter/></body></html>;
}
