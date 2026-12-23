import Image from "next/image";

export function StockPhoto({ name, alt, gallery = false }) {
  const sizes = gallery
    ? "(max-width: 560px) 90vw, (max-width: 900px) 30vw, 420px"
    : "(max-width: 560px) 82vw, (max-width: 900px) 42vw, (max-width: 1420px) 25vw, 315px";

  return (
    <div className="stock-photo">
      <Image src={`/photos/${name}.webp`} alt={alt} fill sizes={sizes} />
    </div>
  );
}
