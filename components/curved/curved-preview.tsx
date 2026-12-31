import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { curved3d, type Curved3D, type Settings } from '../../curved-3d/skill/curved-3d/kit/curved-3d';
import sites from '../../curved-3d/bench/sites.json';

/**
 * Tries the curved 3D kit on this site's own pages: `?curved=1` on the home page or a theme opens it
 * there, with the settings the bench uses. Nothing is loaded without it.
 */
export default function CurvedPreview() {
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  useEffect(() => {
    const site = sites.find(({ url }) => new URL(url).pathname === path);
    if (!site) return;
    const view: Curved3D = curved3d({ button: true, ...(site.settings as Settings) });
    const timer = setTimeout(view.open, 900);
    return () => {
      clearTimeout(timer);
      view.destroy();
    };
  }, [path]);
  return null;
}
