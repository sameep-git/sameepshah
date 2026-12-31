"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photos } from "@/content/photos";
import styles from "@/app/home.module.css";

export default function PhotoStrip() {
  const [active, setActive] = useState(0);
  const swipeStart = useRef(null);
  const swiped = useRef(false);

  function advance(direction) {
    setActive((index) => (index + direction + photos.length) % photos.length);
  }

  function startSwipe(event) {
    swiped.current = false;
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  }

  function finishSwipe(event) {
    const start = swipeStart.current;
    if (!start || !event.isPrimary) return;
    swipeStart.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;

    swiped.current = true;
    advance(dx < 0 ? 1 : -1);
  }

  return (
    <div className={styles.photoStrip} role="group" aria-label="Photo gallery">
      <button
        type="button"
        className={styles.photoStage}
        aria-label="Next photo"
        aria-describedby="current-photo"
        onPointerDown={startSwipe}
        onPointerUp={finishSwipe}
        onPointerCancel={() => { swipeStart.current = null; }}
        onClick={(event) => {
          if (!swiped.current || event.detail === 0) advance(1);
        }}
      >
        {photos.map(({ src, alt, objectPosition }, index) => (
          <span className={styles.photo} key={src} data-active={index === active}>
            <Image
              src={src}
              alt={alt}
              style={{ objectPosition }}
              fill
              draggable={false}
              sizes="(max-width: 700px) calc(100vw - 44px), (max-width: 1150px) 42vw, 490px"
              preload={index === 0}
            />
          </span>
        ))}
      </button>
      <span id="current-photo" className={styles.srOnly} aria-live="polite">
        {photos[active].alt}
      </span>
      <div className={styles.thumbnails}>
        {photos.map(({ src, objectPosition }, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Show photo ${index + 1} of ${photos.length}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="56px"
              style={{ objectPosition }}
              draggable={false}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
