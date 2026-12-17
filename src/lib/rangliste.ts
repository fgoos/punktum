// Rangliste für beliebige Spiele: höchste Punktzahl vorn, Gleichstand teilt sich den Platz (1, 1, 3).

export function rangliste<T extends { punkte: number }>(
  teilnehmer: readonly T[],
): (T & { platz: number })[] {
  const sortiert = [...teilnehmer].sort((a, b) => b.punkte - a.punkte)
  return sortiert.map((t) => ({
    ...t,
    platz: sortiert.findIndex((x) => x.punkte === t.punkte) + 1,
  }))
}
