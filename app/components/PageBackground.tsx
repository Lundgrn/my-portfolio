import Image from "next/image";

export default function PageBackground({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image src={src} alt={alt} fill priority className="object-cover" />
      <div className="absolute inset-0 bg-zinc-50/80" />
    </div>
  );
}
