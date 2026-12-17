"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/data/products";

export function Gallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const main = images[active];
  return (
    <div className="gallery">
      <div className="gallery__main">
        <Image src={main.src} alt={main.alt} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
      </div>
      {images.length > 1 && (
        <div className="gallery__thumbs" role="group" aria-label="Product images">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className="gallery__thumb"
              aria-pressed={i === active}
              aria-label={`Show image ${i + 1}: ${img.alt}`}
              onClick={() => setActive(i)}
            >
              <Image src={img.src} alt="" fill sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
