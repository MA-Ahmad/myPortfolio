/** The designs of the pixels above the page (`pixels.ts`), by name. */
export const TOPS = ['Sunset', 'Starlight', 'Columns', 'Blossom', 'Lit letters', 'Rain'];

/** The design in the address, counted from 1; 0 for none. */
export const topAsked = () => {
  const asked = Number(new URLSearchParams(location.search).get('top'));
  return Number.isInteger(asked) && asked >= 1 && asked <= TOPS.length ? asked : 0;
};
