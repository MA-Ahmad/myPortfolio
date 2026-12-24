import { type RefObject, useEffect, useRef, useState } from 'react';
import type { ModelViewerElement } from '@google/model-viewer/dist/model-viewer';
import { PRODUCT } from 'data/profile';
import { cn } from 'lib/cn';

// The model is saved standing up; this lays it flat, and the target is its centre once it lies down.
const LAID_FLAT = '0deg -90deg 0deg';
const TARGET = '0m 0.2m -3m';
const DISTANCE = '28.9m';
const REST = { theta: 20, phi: 44 };
/** How far the logo leans, in degrees, from one edge of the card to the other. */
const LEAN = { theta: 60, phi: 36 };
/** A press that travels this many pixels counts as a turn. */
const DRAG_SLOP = 5;

const orbit = (theta: number, phi: number) => `${theta}deg ${phi}deg ${DISTANCE}`;

/**
 * The product's logo in 3D: it leans towards the mouse anywhere over the card (`cardRef`) and
 * turns when dragged. model-viewer is large, so it loads only as the card comes near; until then
 * a still of the same model in the same pose stands in, and stays if the model can't load.
 */
export function ProductModel({
  cardRef,
  className
}: {
  cardRef: RefObject<HTMLElement | null>;
  className?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ModelViewerElement>(null);
  const [ready, setReady] = useState(false);
  const [live, setLive] = useState(false);
  const [turned, setTurned] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import('@google/model-viewer/dist/model-viewer.min.js').then(
          () => !cancelled && setReady(true),
          () => {} // Offline or blocked: the still stays.
        );
      },
      { rootMargin: '300px' }
    );
    observer.observe(stage);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!ready || !viewer) return;
    const onLoad = () => setLive(true);
    viewer.addEventListener('load', onLoad);
    return () => viewer.removeEventListener('load', onLoad);
  }, [ready]);

  useEffect(() => {
    const card = cardRef.current;
    const stage = stageRef.current;
    const viewer = viewerRef.current;
    if (!live || !card || !stage || !viewer) return;

    const follows =
      matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    let press: { x: number; y: number } | null = null;
    // Once dragged, the logo stays as it was left until the mouse leaves the card.
    let held = false;

    const onDown = (event: PointerEvent) => {
      press = { x: event.clientX, y: event.clientY };
    };
    const onUp = () => {
      press = null;
    };
    const onMove = (event: PointerEvent) => {
      if (press) {
        if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > DRAG_SLOP) {
          held = true;
          setTurned(true);
        }
        return;
      }
      if (!follows || held || event.pointerType !== 'mouse') return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      viewer.cameraOrbit = orbit(REST.theta - x * LEAN.theta, REST.phi - y * LEAN.phi);
    };
    const onLeave = () => {
      if (!follows || press) return;
      held = false;
      viewer.cameraOrbit = orbit(REST.theta, REST.phi);
    };

    stage.addEventListener('pointerdown', onDown, true);
    window.addEventListener('pointerup', onUp, true);
    window.addEventListener('pointercancel', onUp, true);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);
    return () => {
      stage.removeEventListener('pointerdown', onDown, true);
      window.removeEventListener('pointerup', onUp, true);
      window.removeEventListener('pointercancel', onUp, true);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, [live, cardRef]);

  return (
    <div
      ref={stageRef}
      className={cn(
        'relative aspect-[588/630] select-none overflow-hidden',
        live && 'cursor-grab active:cursor-grabbing',
        className
      )}
      style={{ backgroundImage: `url(${PRODUCT.grid})` }}
    >
      {/* Nudged right: seen from this side, the logo's weight sits left of its centre. */}
      <div className="absolute inset-y-0 left-[3%] w-full">
        <img
          src={PRODUCT.image}
          alt={PRODUCT.imageAlt}
          width={748}
          height={803}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={cn('absolute inset-0 size-full', live && 'invisible')}
        />
        {ready ? (
          <model-viewer
            ref={viewerRef}
            src={PRODUCT.model}
            alt={PRODUCT.imageAlt}
            orientation={LAID_FLAT}
            camera-controls=""
            disable-zoom=""
            disable-pan=""
            disable-tap=""
            interaction-prompt="none"
            camera-target={TARGET}
            camera-orbit={orbit(REST.theta, REST.phi)}
            min-camera-orbit={`auto 0deg ${DISTANCE}`}
            max-camera-orbit={`auto 86deg ${DISTANCE}`}
            field-of-view="18.2deg"
            min-field-of-view="10deg"
            max-field-of-view="45deg"
            shadow-intensity="1"
            shadow-softness="0.85"
            tone-mapping="neutral"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: live ? 1 : 0,
              backgroundColor: 'transparent',
              ['--progress-bar-color' as string]: 'transparent'
            }}
          />
        ) : null}
      </div>
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#1d1c1a]/80 px-2.5 py-1 text-[13px] leading-snug text-[#f5f1ea] transition-opacity duration-200',
          live && !turned ? 'opacity-100' : 'opacity-0'
        )}
      >
        Drag to turn
      </span>
    </div>
  );
}
