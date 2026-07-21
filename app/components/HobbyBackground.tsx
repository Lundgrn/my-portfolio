"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const images = [
  { src: "/hobbies/disc-golf.svg", alt: "Disc golf" },
  { src: "/hobbies/running.svg", alt: "Running" },
  { src: "/hobbies/gym.svg", alt: "Gym" },
];

export default function HobbyBackground() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          priority={i === 0}
          className="object-cover transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === index ? 1 : 0 }}
        />
      ))}
      <div className="absolute inset-0 bg-zinc-50/80" />
    </div>
  );
}
