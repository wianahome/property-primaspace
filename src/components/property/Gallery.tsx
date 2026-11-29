import Image from "next/image";
import type { PropertyImage } from "@/types/property";

type GalleryProps = {
  images: PropertyImage[];
};

export default function Gallery({ images }: GalleryProps) {
  const hero = images[0];
  const rest = images.slice(1, 5);

  return (
    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-sand-100">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {rest.map((image) => (
          <div
            key={image.src}
            className="relative aspect-square overflow-hidden rounded-2xl bg-sand-100"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 33vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
