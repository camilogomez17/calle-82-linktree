import Image from "next/image";

const businesses = [
  {
    name: "Hotel BlueThree Chancay",
    description: "Habitaciones y reservas",
    url: "https://www.hotelbluethreechancay.com/",
    thumbnail: "/thumbnails/hotel-blue-three.webp",
  },
  {
    name: "Calle 82 Nails & Beauty Spa",
    description: "Manicura, pedicura y servicios de spa",
    url: "https://calle-82-nails-and-beauty-spa.vercel.app/",
    thumbnail: "/thumbnails/calle-82-nails.webp",
  },
  {
    name: "Golden Tree",
    description: "Compra de oro, plata y diamantes",
    url: "https://golden-tree-one.vercel.app/",
    thumbnail: "/thumbnails/golden-tree.webp",
  },
];

export default function Home() {
  return (
    <main className="directory">
      <header className="heading">
        <h1>Calle 82</h1>
        <p>Directorio de negocios</p>
      </header>
      <nav aria-label="Sitios de los negocios">
        <ul className="businesses">
          {businesses.map(({ name, description, url, thumbnail }) => (
            <li key={url}>
              <a className="business" href={url}>
                <Image src={thumbnail} alt="" width={140} height={105} unoptimized />
                <span className="business-copy">
                  <span className="business-name">{name}</span>
                  <span className="business-description">{description}</span>
                </span>
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
