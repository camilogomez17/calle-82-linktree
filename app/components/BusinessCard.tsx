import Image from "next/image";

export type BusinessCardProps = { name: string; description: string; url: string; thumbnail: string };

export default function BusinessCard({name, description, url, thumbnail}: BusinessCardProps) {
  return <a className="business" href={url}>
    <Image src={thumbnail} alt="" width={560} height={420} sizes="(max-width: 640px) 100vw, 33vw" />
    <span className="business-copy"><span className="business-name">{name}</span><span className="business-description">{description}</span><span className="business-action">Visitar sitio web <span aria-hidden="true">↗</span></span></span>
  </a>;
}
