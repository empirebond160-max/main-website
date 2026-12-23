import Image from "next/image";

export function BrandLogo({
  className,
  alt = "Vishal Graphics — Division of Printing & Packaging",
  sizes,
  loading = "eager",
}) {
  return (
    <Image
      className={className}
      src="/brand/vishal-graphics-logo.png"
      width={1536}
      height={1024}
      sizes={sizes}
      alt={alt}
      loading={loading}
    />
  );
}
