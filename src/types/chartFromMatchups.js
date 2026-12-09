/**
 * Builds the legacy IMMUNITY / RESIST / STRENGTH maps (attacking type → defending
 * types) from an ordered decomp matchup table, so both views share one source.
 * @param {Record<string,string>} types - the generation's TYPES
 * @param {Array<[string,string,number]>} rows - [attacker, defender, multiplier×10]
 * @returns {{IMMUNITY: object, RESIST: object, STRENGTH: object}}
 */
export function chartFromMatchups(types, rows) {
  const chart = { IMMUNITY: {}, RESIST: {}, STRENGTH: {} };
  for (const t of Object.keys(types)) {
    chart.IMMUNITY[t] = [];
    chart.RESIST[t] = [];
    chart.STRENGTH[t] = [];
  }
  const kind = { 0: 'IMMUNITY', 5: 'RESIST', 20: 'STRENGTH' };
  for (const [a, d, m] of rows) {
    const list = chart[kind[m]]?.[a];
    if (list && d in types && !list.includes(d)) list.push(d);
  }
  return chart;
}
