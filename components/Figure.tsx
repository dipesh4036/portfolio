import Image from "next/image";

export function Figure({
  src,
  alt,
  caption,
  width = 640,
  height = 360,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="my-6">
      <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-box">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-auto object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-center font-sans text-xs italic text-dim">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
