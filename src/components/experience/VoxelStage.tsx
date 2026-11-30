"use client";

import { useEffect, useRef, useState } from "react";
import { createStage, type SceneKey } from "./stage";
import { CAPTIONS, STAGE_THEMES, THEME_EVENT, currentTheme, type ThemeName } from "./themes";

/* Lienzo fijo detrás del contenido y la cartela que nombra cada figura. */
export default function VoxelStage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const angles = useRef<HTMLSpanElement>(null);
  const [scene, setScene] = useState<SceneKey>("hero");

  useEffect(() => {
    if (!canvas.current) return;
    const stage = createStage(canvas.current, STAGE_THEMES[currentTheme()], {
      onScene: setScene,
      onAngles: (yaw, pitch) => {
        if (angles.current) angles.current.textContent = `${yaw.toFixed(1)}° / ${pitch.toFixed(1)}°`;
      },
    });
    // Al cambiar de tema la pieza funde su paleta en lugar de saltar.
    const onTheme = (e: Event) => stage.setTheme(STAGE_THEMES[(e as CustomEvent<ThemeName>).detail]);
    window.addEventListener(THEME_EVENT, onTheme);
    return () => {
      window.removeEventListener(THEME_EVENT, onTheme);
      stage.destroy();
    };
  }, []);

  const caption = CAPTIONS[scene];

  return (
    <>
      <canvas ref={canvas} className="xp-stage" aria-hidden />
      <p className="xp-fig" aria-hidden data-scene={scene} data-empty={caption ? undefined : ""}>
        <span key={scene} className="xp-fig__text">
          {caption}
        </span>
        <span className="xp-fig__angles" ref={angles} />
      </p>
    </>
  );
}
