#!/usr/bin/env node
/**
 * The Pokédex's formes: src/dex/formes.js, from Pokémon Showdown's data (decomps/pokemon-showdown).
 *
 *   node scripts/gen-species-formes.mjs
 *
 * `PICTURED` pairs the formes that have a picture in world-base (pokemon/front/<sprite>.png, PokeAPI's numbers) with
 * Showdown's. Their types, stats, abilities, height and weight are Showdown's, in every generation they are in
 * (`data/mods/gen<N>` over the later one's). `LOOKS` are the ones that differ only in looks (and Arceus's type).
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { DATA_ROOT } from './lib/dexFile.mjs';

const SHOWDOWN = path.join(DATA_ROOT, 'decomps', 'pokemon-showdown', 'data');
const LAST = 9;

function readTable(rel) {
  const src = fs.readFileSync(path.join(SHOWDOWN, rel), 'utf8');
  return vm.runInNewContext(`(${src.slice(src.indexOf('= {') + 2).replace(/;\s*$/, '')})`);
}

const DEX = readTable('pokedex.ts');
const MODS = {};
for (let gen = 3; gen < LAST; gen++) {
  const rel = `mods/gen${gen}/pokedex.ts`;
  MODS[gen] = fs.existsSync(path.join(SHOWDOWN, rel)) ? readTable(rel) : {};
}
/** A species or forme as it is in a generation. */
function inGen(id, gen) {
  let s = DEX[id];
  for (let g = LAST - 1; g >= gen; g--) if (MODS[g][id]) s = { ...s, ...MODS[g][id] };
  return s;
}

// First picture number, the generations the formes are in, and Showdown's ids from that number on (null: none, or one left out).
const PICTURED = [
  [10001, 3, 9, 'deoxysattack deoxysdefense deoxysspeed'],
  [10004, 4, 9, 'wormadamsandy wormadamtrash shayminsky giratinaorigin rotomheat rotomwash rotomfrost rotomfan rotommow'],
  [10013, 3, 9, 'castformsunny castformrainy castformsnowy'],
  [10016, 5, 9, 'basculinbluestriped darmanitanzen meloettapirouette tornadustherian thundurustherian landorustherian kyuremblack kyuremwhite'],
  [10025, 6, 9, 'meowsticf aegislashblade pumpkaboosmall pumpkaboolarge pumpkaboosuper gourgeistsmall gourgeistlarge gourgeistsuper'],
  [10033, 6, 7, `venusaurmega charizardmegax charizardmegay blastoisemega alakazammega gengarmega kangaskhanmega pinsirmega
    gyaradosmega aerodactylmega mewtwomegax mewtwomegay ampharosmega scizormega heracrossmega houndoommega tyranitarmega
    blazikenmega gardevoirmega mawilemega aggronmega medichammega manectricmega banettemega absolmega garchompmega
    lucariomega abomasnowmega - latiasmega latiosmega swampertmega sceptilemega sableyemega altariamega gallademega
    audinomega sharpedomega slowbromega steelixmega pidgeotmega glaliemega dianciemega metagrossmega kyogreprimal
    groudonprimal rayquazamega`],
  [10086, 6, 9, 'hoopaunbound'],
  [10087, 6, 7, 'cameruptmega lopunnymega salamencemega beedrillmega'],
  [10091, 7, 9, 'rattataalola raticatealola'],
  [10100, 7, 9, `raichualola sandshrewalola sandslashalola vulpixalola ninetalesalola diglettalola dugtrioalola meowthalola
    persianalola geodudealola graveleralola golemalola grimeralola mukalola exeggutoralola marowakalola`],
  [10118, 6, 9, 'zygarde10'], [10120, 7, 9, 'zygardecomplete'],
  [10123, 7, 9, 'oricoriopompom oricoriopau oricoriosensu lycanrocmidnight wishiwashischool'],
  [10136, 7, 9, 'miniormeteor'],
  [10152, 7, 9, 'lycanrocdusk'], [10155, 7, 9, 'necrozmaduskmane necrozmadawnwings'], [10157, 7, 7, 'necrozmaultra'],
  [10161, 8, 9, `meowthgalar ponytagalar rapidashgalar slowpokegalar slowbrogalar farfetchdgalar weezinggalar mrmimegalar
    articunogalar zapdosgalar moltresgalar slowkinggalar corsolagalar zigzagoongalar linoonegalar darumakagalar
    darmanitangalar darmanitangalarzen yamaskgalar stunfiskgalar`],
  [10185, 8, 9, 'eiscuenoice - morpekohangry zaciancrowned zamazentacrowned - urshifurapidstrike - calyrexice calyrexshadow'],
  [10229, 8, 9, `growlithehisui arcaninehisui voltorbhisui electrodehisui typhlosionhisui qwilfishhisui sneaselhisui
    samurotthisui lilliganthisui zoruahisui zoroarkhisui braviaryhisui sliggoohisui goodrahisui avalugghisui
    decidueyehisui dialgaorigin palkiaorigin basculinwhitestriped basculegionf enamorustherian`],
  [10250, 9, 9, 'taurospaldeacombat taurospaldeablaze taurospaldeaaqua wooperpaldea'],
];

// Sprite suffixes by species, from a generation on; `base` is the name of the one the plain picture shows.
const letters = [...'BCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l => [l.toLowerCase(), l]);
const words = list => list.split(' ').map(w => [w, w.replace(/-/g, ' ').toUpperCase()]);
const LOOKS = [
  [201, 2, 'A', [...letters, ['exclamation', '!', 3], ['question', '?', 3]]],
  [412, 4, 'PLANT', words('sandy trash')],
  [421, 4, 'OVERCAST', words('sunshine')],
  [422, 4, 'WEST', words('east')],
  [423, 4, 'WEST', words('east')],
  [585, 5, 'SPRING', words('summer autumn winter')],
  [586, 5, 'SPRING', words('summer autumn winter')],
];
const ARCEUS = 'fighting flying poison ground rock bug ghost steel fire water grass electric psychic ice dragon dark fairy';

const upper = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
const STAT = { hp: 'HP', atk: 'ATTACK', def: 'DEFENSE', spa: 'SPECIAL_ATTACK', spd: 'SPECIAL_DEFENSE', spe: 'SPEED' };
const REGION = { Alola: 'ALOLAN', Galar: 'GALARIAN', Hisui: 'HISUIAN', Paldea: 'PALDEAN', F: 'FEMALE' };
const label = forme => forme.split('-').map(w => REGION[w] ?? w.toUpperCase()).join(' ');

function values(id, gen) {
  const s = inGen(id, gen);
  return {
    types: s.types.map(upper),
    base_stats: Object.fromEntries(Object.entries(STAT).map(([k, v]) => [v, s.baseStats[k]])),
    abilities: Object.entries(s.abilities).filter(([slot]) => slot !== 'S' && (slot !== 'H' || gen >= 5))
      .map(([slot, name]) => ({ hidden: slot === 'H', name: upper(name) })),
    height: s.heightm,
    weight: s.weightkg,
  };
}

const FORMES = {};
const add = (id, forme) => (FORMES[id] ??= { base: 'NORMAL', formes: [] }).formes.push(forme);
for (const [first, from, to, ids] of PICTURED) {
  ids.trim().split(/\s+/).forEach((id, i) => {
    if (id === '-') return;
    const s = DEX[id];
    if (!s?.forme) throw new Error(`no forme ${id}`);
    const latest = values(id, to);
    const before = {};
    let next = latest;
    for (let gen = to - 1; gen >= from; gen--) {
      const now = values(id, gen);
      const changed = Object.fromEntries(Object.entries(now).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(next[k])));
      if (Object.keys(changed).length) before[gen] = changed;
      next = now;
    }
    add(s.num, { name: label(s.forme), sprite: String(first + i), from, ...(to < LAST ? { to } : {}), ...latest, ...(Object.keys(before).length ? { before } : {}) });
    const base = DEX[s.baseSpecies.toLowerCase().replace(/[^a-z0-9]/g, '')];
    if (base?.baseForme) FORMES[s.num].base = label(base.baseForme);
  });
}
for (const [id, from, base, looks] of LOOKS) {
  for (const [suffix, name, since = from] of looks) add(id, { name, sprite: `${id}-${suffix}`, from: since });
  FORMES[id].base = base;
}
for (const type of ARCEUS.split(' ')) add(493, { name: type.toUpperCase(), sprite: `493-${type}`, from: type === 'fairy' ? 6 : 4, types: [type.toUpperCase()] });
// Named for what the plain picture is, where Showdown gives the base no name.
Object.assign(FORMES[678], { base: 'MALE' });
Object.assign(FORMES[902], { base: 'MALE' });

const lines = Object.entries(FORMES).map(([id, { base, formes }]) =>
  `  ${id}: { base: ${JSON.stringify(base)}, formes: [\n${formes.map(f => `    ${JSON.stringify(f)},`).join('\n')}\n  ] },`);
fs.writeFileSync(path.join(DATA_ROOT, 'src', 'dex', 'formes.js'), `// Generated by scripts/gen-species-formes.mjs: do not edit by hand.

/**
 * National dex id → its formes in the Pokédex: \`base\` names the plain one, \`formes\` are the others. \`sprite\` is the
 * picture's name (pokemon/front/<sprite>.png), \`from\` and \`to\` the generations it is in, the rest what it has
 * different from the species; \`before[gen]\` is what it had up to that generation. Read it with \`getFormes\`.
 */
export const FORMES = Object.freeze({
${lines.join('\n')}
});
`);
