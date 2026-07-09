"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  images?: string[];
}

export default function PropertyGallery({ images }: Props) {
  const [selected, setSelected] = useState(images ?  images[0] : "");

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="group overflow-hidden rounded-2xl">
        {selected&&<Image
          src={selected}
          alt=""
          width={1000}
          height={700}
          className="h-125 w-full object-cover transition duration-500 group-hover:scale-110 cursor-zoom-in"
        />}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto">
        {images?.map((img) => (
          <button
            key={img}
            onClick={() => setSelected(img)}
            className={`overflow-hidden rounded-xl border-2 ${
              selected === img ? "border-blue-500" : "border-transparent"
            }`}
          >
            <Image
              src={img}
              alt=""
              width={120}
              height={80}
              className="h-20 w-28 object-cover hover:opacity-80"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
