import { calcMoveDamage } from './calcDamage.js';

const stats = { attack: 100, defense: 100, spAttack: 100, spDefense: 100 };
const side = (o = {}) => ({ types: ['NORMAL'], stats: { ...stats, ...o.stats }, stages: {}, hp: 100, maxHp: 100, ...o, ...(o.stats ? { stats: { ...stats, ...o.stats } } : {}) });
const hit = ({ attacker, defender, gen = 7, ...input } = {}) => calcMoveDamage({
  level: 50, power: 80, moveType: 'FIRE', category: 'PHYSICAL', ...input, attacker: side(attacker), defender: side(defender),
}, gen);
const BASE = hit().damage;

describe('calcDamageModern', () => {
  test('Charge, Helping Hand and Flash Fire strengthen the move', () => {
    const electric = hit({ moveType: 'ELECTRIC' }).damage;
    expect(hit({ moveType: 'ELECTRIC', attacker: { charged: true } }).damage).toBeGreaterThan(electric * 1.8);
    expect(hit({ attacker: { helpingHand: true } }).damage).toBeGreaterThan(BASE * 1.4);
    expect(hit({ attacker: { flashFire: true } }).damage).toBeGreaterThan(BASE * 1.4);
  });

  test('a terrain strengthens its type for a grounded user: ×1.5, ×1.3 from Gen 8', () => {
    const at = (gen, grounded) => hit({ gen, moveType: 'GRASS', power: 100, attacker: { grounded }, field: { terrain: 'GRASSY_TERRAIN' } }).damage;
    expect(at(7, false)).toBe(hit({ moveType: 'GRASS', power: 100 }).damage);
    expect(at(7, true)).toBe(hit({ moveType: 'GRASS', power: 150 }).damage);
    expect(at(8, true)).toBe(hit({ gen: 8, moveType: 'GRASS', power: 130 }).damage);
  });

  test('Misty Terrain halves Dragon moves and Grassy Terrain Earthquake on a grounded target', () => {
    const defender = { grounded: true };
    expect(hit({ moveType: 'DRAGON', defender, field: { terrain: 'MISTY_TERRAIN' } }).damage).toBe(hit({ moveType: 'DRAGON', power: 40 }).damage);
    expect(hit({ moveType: 'GROUND', moveId: 89, defender, field: { terrain: 'GRASSY_TERRAIN' } }).damage)
      .toBe(hit({ moveType: 'GROUND', power: 40 }).damage);
  });

  test('Ground moves miss an airborne target and hit a grounded Flying type or Levitate', () => {
    const ground = { moveType: 'GROUND' };
    expect(hit({ ...ground, defender: { airborne: true } }).immune).toBe(true);
    expect(hit({ ...ground, defender: { types: ['FLYING'] } }).immune).toBe(true);
    expect(hit({ ...ground, defender: { types: ['FLYING'], grounded: true } }).effectiveness).toBe(1);
    expect(hit({ ...ground, defender: { ability: 'LEVITATE' } }).immuneBy).toBe('LEVITATE');
    expect(hit({ ...ground, defender: { ability: 'LEVITATE', grounded: true } }).effectiveness).toBe(1);
    expect(hit({ ...ground, defender: { types: ['FLYING'] }, mods: { hitsAirborne: true } }).effectiveness).toBe(1);
  });

  test('mods pick the stats: Psyshock, Body Press, Foul Play, Sacred Sword, Photon Geyser', () => {
    const special = { category: 'SPECIAL' };
    expect(hit({ ...special, defender: { stats: { defense: 200 } }, mods: { defenseStat: 'defense' } }).damage)
      .toBe(hit({ defender: { stats: { defense: 200 } } }).damage);
    expect(hit({ attacker: { stats: { defense: 200 } }, mods: { attackStat: 'defense' } }).damage).toBe(hit({ attacker: { stats: { attack: 200 } } }).damage);
    expect(hit({ defender: { stats: { attack: 200 } }, mods: { targetAttack: true } }).damage).toBe(hit({ attacker: { stats: { attack: 200 } } }).damage);
    expect(hit({ defender: { stages: { defense: 6 } }, mods: { ignoreDefenseStages: true } }).damage).toBe(BASE);
    expect(hit({ ...special, attacker: { stats: { attack: 200 } }, mods: { physical: true } }).damage).toBe(hit({ attacker: { stats: { attack: 200 } } }).damage);
  });

  test('mods change the type chart: Freeze-Dry, Flying Press, and an ignored ability', () => {
    expect(hit({ moveType: 'ICE', defender: { types: ['WATER'] }, mods: { superEffectiveOn: 'WATER' } }).effectiveness).toBe(2);
    expect(hit({ moveType: 'FIGHTING', defender: { types: ['GRASS'] }, mods: { extraType: 'FLYING' } }).effectiveness).toBe(2);
    expect(hit({ moveType: 'GROUND', defender: { ability: 'LEVITATE' }, mods: { ignoreAbility: true } }).immune).toBeFalsy();
  });

  test('Miracle Eye opens Dark types to Psychic, Tar Shot doubles Fire', () => {
    expect(hit({ moveType: 'PSYCHIC', defender: { types: ['DARK'] } }).immune).toBe(true);
    expect(hit({ moveType: 'PSYCHIC', defender: { types: ['DARK'], miracleEye: true } }).effectiveness).toBe(1);
    expect(hit({ defender: { tarShot: true } }).effectiveness).toBe(2);
  });

  test('Aurora Veil halves both sides, but not a crit; Wonder Room swaps the defences', () => {
    expect(hit({ field: { auroraVeil: true } }).damage).toBe(Math.floor(BASE / 2));
    expect(hit({ field: { auroraVeil: true }, isCrit: true }).damage).toBe(hit({ isCrit: true }).damage);
    expect(hit({ defender: { stats: { spDefense: 200 } }, field: { wonderRoom: true } }).damage)
      .toBe(hit({ defender: { stats: { defense: 200 } } }).damage);
  });
});

describe('calcDamageModern held items', () => {
  const special = { category: 'SPECIAL' };
  const atk = n => ({ attacker: { stats: { attack: n, spAttack: n } } });
  const def = n => ({ defender: { stats: { defense: n, spDefense: n } } });
  const dmg = input => hit(input).damage;

  test('a type booster raises the power of its own type by 20%', () => {
    const attacker = { holdEffect: 'FIRE_POWER', holdParam: 20 };
    expect(dmg({ attacker })).toBe(dmg({ power: 96 }));
    expect(dmg({ attacker, moveType: 'WATER' })).toBe(dmg({ moveType: 'WATER' }));
  });

  test('Choice Band raises physical moves only', () => {
    const attacker = { holdEffect: 'CHOICE_BAND' };
    expect(dmg({ attacker })).toBe(dmg(atk(150)));
    expect(dmg({ ...special, attacker })).toBe(dmg(special));
  });

  test('species items double the right stat, for their own species only', () => {
    const pikachu = { holdEffect: 'LIGHT_BALL', species: 'PIKACHU' };
    expect(dmg({ attacker: pikachu })).toBe(dmg(atk(200)));
    expect(dmg({ ...special, attacker: pikachu })).toBe(dmg({ ...special, ...atk(200) }));
    expect(dmg({ attacker: { ...pikachu, species: 'RAICHU' } })).toBe(BASE);
    expect(dmg({ attacker: { holdEffect: 'THICK_CLUB', species: 'MAROWAK' } })).toBe(dmg(atk(200)));
    expect(dmg({ ...special, attacker: { holdEffect: 'DEEP_SEA_TOOTH', species: 'CLAMPERL' } })).toBe(dmg({ ...special, ...atk(200) }));
    const scale = { holdEffect: 'DEEP_SEA_SCALE', species: 'CLAMPERL' };
    expect(dmg({ ...special, defender: scale })).toBe(dmg({ ...special, ...def(200) }));
    expect(dmg({ defender: scale })).toBe(BASE);
    const ditto = { holdEffect: 'METAL_POWDER', species: 'DITTO' };
    expect(dmg({ defender: ditto })).toBe(dmg(def(200)));
    expect(dmg({ ...special, defender: ditto })).toBe(dmg(special));
  });

  test('Soul Dew: Sp. Atk and Sp. Def ×1.5 to Gen 6, Psychic and Dragon power ×1.2 from Gen 7', () => {
    const latios = { holdEffect: 'SOUL_DEW', species: 'LATIOS' };
    expect(dmg({ ...special, gen: 6, attacker: latios })).toBe(dmg({ ...special, gen: 6, ...atk(150) }));
    expect(dmg({ ...special, gen: 6, defender: latios })).toBe(dmg({ ...special, gen: 6, ...def(150) }));
    expect(dmg({ ...special, attacker: latios })).toBe(dmg(special));
    expect(dmg({ ...special, defender: latios })).toBe(dmg(special));
    expect(dmg({ ...special, moveType: 'DRAGON', attacker: latios })).toBe(dmg({ ...special, moveType: 'DRAGON', power: 96 }));
  });

  test('Explosion halves Defense in Gen 4 and not from Gen 5', () => {
    const boom = gen => dmg({ gen, moveEffect: 'EXPLOSION' });
    expect(boom(4)).toBe(dmg({ gen: 4, ...def(50) }));
    expect(boom(5)).toBe(dmg({ gen: 5 }));
  });
});
