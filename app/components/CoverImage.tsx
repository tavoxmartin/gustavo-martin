"use client";

import { useState } from "react";

const BASE = "rounded-[20px] outline outline-[var(--color-border)] -outline-offset-1";

// Landscape covers fill the column and are cropped to a fixed band. Portrait
// covers would lose most of the photo that way, so once the image reports its
// real size they switch to being shown whole: centered, capped at 70vh tall.
export function CoverImage({ src }: { src: string }) {
  const [isPortrait, setIsPortrait] = useState(false);

  function detect(img: HTMLImageElement | null) {
    if (img?.complete && img.naturalWidth > 0) {
      setIsPortrait(img.naturalHeight > img.naturalWidth);
    }
  }

  return (
    // Decorative: the headline above carries the meaning and the caption
    // credits the photographer, so an alt would only repeat one of them.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={detect}
      src={src}
      alt=""
      onLoad={(e) => detect(e.currentTarget)}
      className={
        isPortrait
          ? `${BASE} mx-auto block h-auto max-h-[70vh] w-auto max-w-full`
          : `${BASE} max-h-[260px] w-full object-cover sm:max-h-[420px]`
      }
    />
  );
}
