/** Place of card j when card `current` is selected, out of n. Used for the first paint and in the browser. */
export function place(j: number, current: number, n: number) {
  let offset = (((j - current) % n) + n) % n;
  if (offset > n / 2) offset -= n;
  const away = Math.abs(offset);
  return {
    selected: away === 0,
    vars: {
      '--o': offset,
      '--s': away === 0 ? 1 : away === 1 ? 0.64 : 0.5,
      '--z': 10 - away,
      '--a': away > 1 ? 0 : 1,
      '--dim': away === 0 ? 0 : 0.58,
    },
  };
}
