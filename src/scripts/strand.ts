// One cubic per strand. Scrolling gathers the loose ends toward the case study.
export function strand(i: number, progress: number, dx: number, dy: number) {
  const spread = 1 - progress;
  const start = 990 + i * 10 - 430 * progress;
  const a = 1100 - i * 23 * spread + dx;
  const b = 1400 - i * 10 + dx - 850 * progress;
  const end = 150 + i * 7 * spread;
  return `M${start} -50 C${a} ${330 + dy} ${b} ${410 - dy} ${end} 850`;
}
