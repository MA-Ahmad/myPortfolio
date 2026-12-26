/** Pictures as text, to be written into the drawings that hold them. */
const found = new Map<string, string | null>();
const coming = new Set<Promise<void>>();

/** The picture at an address as text, or nothing until it is there. */
export function written(src: string) {
  if (!found.has(src)) {
    found.set(src, null);
    const one: Promise<void> = fetchText(src).then(
      (text) => void found.set(src, text),
      () => {}
    );
    coming.add(one);
    void one.finally(() => coming.delete(one));
  }
  return found.get(src);
}

/** Waits for those that are on their way. True when there were any. */
export async function arrivals(patience: number) {
  if (!coming.size) return false;
  await Promise.race([Promise.all(coming), new Promise((done) => setTimeout(done, patience))]);
  return true;
}

async function fetchText(src: string) {
  const answer = await fetch(src, { mode: 'cors', credentials: 'same-origin' });
  if (!answer.ok) return null;
  const blob = await answer.blob();
  return new Promise<string>((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(reader.result as string);
    reader.onerror = fail;
    reader.readAsDataURL(blob);
  });
}
