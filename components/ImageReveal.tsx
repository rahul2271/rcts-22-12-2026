import Image from "next/image";
type Props = { src: string; alt: string; className?: string; priority?: boolean; sizes?: string; caption?: string; position?: string };
export default function ImageReveal({ src, alt, className = "aspect-[16/9]", priority, sizes = "100vw", caption, position = "center" }: Props) {
  return (
    <figure className={className + " relative overflow-hidden bg-coal"}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      {caption && <figcaption className="absolute bottom-4 left-4 rounded bg-ink/90 px-3 py-1.5 font-mono text-[11px]">{caption}</figcaption>}
    </figure>
  );
}
