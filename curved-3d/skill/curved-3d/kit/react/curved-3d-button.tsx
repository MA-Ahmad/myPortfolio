'use client';

import { useEffect } from 'react';
import { curved3d, type Settings } from './curved-3d';

const settings: Settings = {
  button: true
};

/** Adds the 3D button to the corner of every page. The view's own code is fetched only when someone reaches for it. */
export function Curved3DButton() {
  useEffect(() => {
    const view = curved3d(settings);
    return () => view.destroy();
  }, []);
  return null;
}
