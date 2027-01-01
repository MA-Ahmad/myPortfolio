'use client';

// A client component: in the App Router (v0, `npx shadcn add`) it runs in the browser. The Pages Router ignores this.
import { useEffect, useRef, useState } from 'react';
import { Volume2Icon, VolumeOffIcon } from 'lucide-react';
import { Hologram } from './hologram';
import styles from './hologram-2027.module.css';

const ASSETS = '/blocks/hologram-2027/';

/**
 * 2027 in sparks, rising out of a small glass projector full of gears. Drag to turn the number, press
 * it for a burst.
 */
export default function Hologram2027() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hologram = useRef<Hologram | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'flat'>('loading');
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      hologram.current = new Hologram(canvasRef.current!, {
        assets: ASSETS,
        calm,
        onReady: () => setState('ready'),
        onError: () => setState('flat')
      });
    } catch {
      // No WebGL: a still picture stands in.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState('flat');
    }
    return () => {
      hologram.current?.dispose();
      hologram.current = null;
    };
  }, []);

  const toggleSound = () => {
    hologram.current?.setSound(!sound);
    setSound(!sound);
  };

  return (
    <section className={styles.stage} data-state={state}>
      {state === 'flat' ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.still} src={`${ASSETS}still.jpg`} alt="2027 written in sparks above a small glass projector" />
      ) : (
        <>
          <canvas
            ref={canvasRef}
            className={styles.view}
            tabIndex={0}
            role="img"
            aria-label="2027 written in sparks above a small glass projector. Drag or use the arrow keys to turn it, press it or the space bar for a burst."
          />
          <button type="button" className={styles.sound} aria-pressed={sound} aria-label="Sound" onClick={toggleSound}>
            {sound ? <Volume2Icon aria-hidden /> : <VolumeOffIcon aria-hidden />}
          </button>
        </>
      )}
    </section>
  );
}
