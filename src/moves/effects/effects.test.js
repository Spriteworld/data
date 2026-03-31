import { STATUS } from '../../status.js';
import { MOVE_EFFECTS } from './index.js';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function makeMon(statusOverrides = {}) {
  return {
    currentHp: 100,
    maxHp: 100,
    getName: () => 'TestMon',
    takeDamage: jest.fn(function(d) { this.currentHp -= d; }),
    status: {
      [STATUS.SLEEP]:    0,
      [STATUS.POISON]:   0,
      [STATUS.BURN]:     0,
      [STATUS.FROZEN]:   0,
      [STATUS.PARALYZE]: 0,
      [STATUS.TOXIC]:    0,
      ...statusOverrides,
    },
    modifiers: {},
  };
}

function hitInfo(damage = 10) { return { damage }; }
function missInfo()           { return { damage: 0 }; }

// ─── Primary status effects ───────────────────────────────────────────────────

describe('thunder wave', () => {
  const effect = MOVE_EFFECTS['thunder wave'];

  test('paralyzes the defender', () => {
    const defender = makeMon();
    effect(makeMon(), defender, missInfo());
    expect(defender.status[STATUS.PARALYZE]).toBe(1);
  });

  test('returns a message containing "paralyzed"', () => {
    const result = effect(makeMon(), makeMon(), missInfo());
    expect(result.message).toContain('paralyzed');
  });

  test('returns null if defender already has a status condition', () => {
    const defender = makeMon({ [STATUS.BURN]: 1 });
    expect(effect(makeMon(), defender, missInfo())).toBeNull();
    expect(defender.status[STATUS.PARALYZE]).toBe(0);
  });
});

describe('toxic', () => {
  const effect = MOVE_EFFECTS['toxic'];

  test('badly poisons the defender', () => {
    const defender = makeMon();
    effect(makeMon(), defender, missInfo());
    expect(defender.status[STATUS.TOXIC]).toBe(1);
  });

  test('returns null if defender already has a status condition', () => {
    const defender = makeMon({ [STATUS.PARALYZE]: 1 });
    expect(effect(makeMon(), defender, missInfo())).toBeNull();
  });
});

describe('will-o-wisp', () => {
  const effect = MOVE_EFFECTS['will-o-wisp'];

  test('burns the defender', () => {
    const defender = makeMon();
    effect(makeMon(), defender, missInfo());
    expect(defender.status[STATUS.BURN]).toBe(1);
  });

  test('sets modifiers.burn for CalcDamage', () => {
    const defender = makeMon();
    effect(makeMon(), defender, missInfo());
    expect(defender.modifiers.burn).toBe(true);
  });
});

// ─── Secondary status effects ─────────────────────────────────────────────────

describe('flamethrower (10% burn)', () => {
  const effect = MOVE_EFFECTS['flamethrower'];

  test('burns defender when damage > 0 and roll succeeds', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.05);
    const defender = makeMon();
    const result = effect(makeMon(), defender, hitInfo(90));
    expect(defender.status[STATUS.BURN]).toBe(1);
    expect(result.message).toContain('burned');
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null when roll fails', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.15);
    expect(effect(makeMon(), makeMon(), hitInfo(90))).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null when damage is 0 (type immune)', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.05);
    expect(effect(makeMon(), makeMon(), missInfo())).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null if defender already has a status condition', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.05);
    const defender = makeMon({ [STATUS.PARALYZE]: 1 });
    expect(effect(makeMon(), defender, hitInfo(90))).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });
});

describe('body slam (30% paralysis)', () => {
  const effect = MOVE_EFFECTS['body slam'];

  test('paralyzes defender at 30% roll', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.25);
    const defender = makeMon();
    effect(makeMon(), defender, hitInfo(40));
    expect(defender.status[STATUS.PARALYZE]).toBe(1);
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null when roll fails', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.35);
    expect(effect(makeMon(), makeMon(), hitInfo(40))).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });
});

// ─── Recoil effects ───────────────────────────────────────────────────────────

describe('double-edge (1/3 recoil)', () => {
  const effect = MOVE_EFFECTS['double-edge'];

  test('attacker takes floor(damage / 3) recoil', () => {
    const attacker = makeMon();
    effect(attacker, makeMon(), hitInfo(30));
    expect(attacker.takeDamage).toHaveBeenCalledWith(10);
  });

  test('returns message containing "recoil"', () => {
    const attacker = makeMon();
    const result = effect(attacker, makeMon(), hitInfo(30));
    expect(result.message).toContain('recoil');
  });

  test('returns null when damage is 0', () => {
    expect(effect(makeMon(), makeMon(), missInfo())).toBeNull();
  });
});

describe('take down (1/4 recoil)', () => {
  const effect = MOVE_EFFECTS['take down'];

  test('attacker takes floor(damage / 4) recoil', () => {
    const attacker = makeMon();
    effect(attacker, makeMon(), hitInfo(40));
    expect(attacker.takeDamage).toHaveBeenCalledWith(10);
  });
});

// ─── Drain effects ────────────────────────────────────────────────────────────

describe('mega drain (50% drain)', () => {
  const effect = MOVE_EFFECTS['mega drain'];

  test('attacker recovers floor(damage / 2) HP', () => {
    const attacker = { ...makeMon(), currentHp: 50, maxHp: 100 };
    effect(attacker, makeMon(), hitInfo(30));
    expect(attacker.currentHp).toBe(65);
  });

  test('does not exceed maxHp', () => {
    const attacker = { ...makeMon(), currentHp: 95, maxHp: 100 };
    effect(attacker, makeMon(), hitInfo(30));
    expect(attacker.currentHp).toBe(100);
  });

  test('returns message containing "drained"', () => {
    const attacker = { ...makeMon(), currentHp: 50, maxHp: 100 };
    const result = effect(attacker, makeMon(), hitInfo(30));
    expect(result.message).toContain('drained');
  });

  test('returns null when damage is 0', () => {
    const attacker = { ...makeMon(), currentHp: 50, maxHp: 100 };
    expect(effect(attacker, makeMon(), missInfo())).toBeNull();
  });
});

// ─── Tri Attack (20% random status) ──────────────────────────────────────────

describe('tri attack (20% burn/freeze/paralysis)', () => {
  const effect = MOVE_EFFECTS['tri attack'];

  test('applies one of burn, freeze, or paralysis at 20% chance', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1); // 10 < 20 → applies
    const defender = makeMon();
    effect(makeMon(), defender, hitInfo(40));
    const applied = [STATUS.BURN, STATUS.FROZEN, STATUS.PARALYZE]
      .some(s => defender.status[s] === 1);
    expect(applied).toBe(true);
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null when the roll misses (>= 20%)', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.25); // 25 >= 20 → no effect
    expect(effect(makeMon(), makeMon(), hitInfo(40))).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null when damage is 0', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1);
    expect(effect(makeMon(), makeMon(), missInfo())).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null if defender already has a status condition', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1);
    const defender = makeMon({ [STATUS.POISON]: 1 });
    expect(effect(makeMon(), defender, hitInfo(40))).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });
});

// ─── Twineedle (20% poison) ───────────────────────────────────────────────────

describe('twineedle (20% poison)', () => {
  const effect = MOVE_EFFECTS['twineedle'];

  test('poisons the defender at 20% chance', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1);
    const defender = makeMon();
    effect(makeMon(), defender, hitInfo(20));
    expect(defender.status[STATUS.POISON]).toBe(1);
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null when the roll misses', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.25);
    expect(effect(makeMon(), makeMon(), hitInfo(20))).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null when damage is 0', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1);
    expect(effect(makeMon(), makeMon(), missInfo())).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });

  test('returns null if defender already has a status condition', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.1);
    const defender = makeMon({ [STATUS.PARALYZE]: 1 });
    expect(effect(makeMon(), defender, hitInfo(20))).toBeNull();
    jest.spyOn(Math, 'random').mockRestore();
  });
});

// ─── Yawn ─────────────────────────────────────────────────────────────────────

describe('yawn', () => {
  const effect = MOVE_EFFECTS['yawn'];

  function makeYawnMon(overrides = {}) {
    return {
      getName: () => 'TargetMon',
      status: { [STATUS.SLEEP]: 0, [STATUS.BURN]: 0, [STATUS.POISON]: 0, [STATUS.FROZEN]: 0, [STATUS.PARALYZE]: 0, [STATUS.TOXIC]: 0 },
      volatileStatus: { yawnCounter: 0 },
      ...overrides,
    };
  }

  test('sets yawnCounter to 2 on the defender', () => {
    const defender = makeYawnMon();
    effect(makeMon(), defender, missInfo());
    expect(defender.volatileStatus.yawnCounter).toBe(2);
  });

  test('returns a "grew drowsy" message', () => {
    const result = effect(makeMon(), makeYawnMon(), missInfo());
    expect(result.message).toContain('drowsy');
  });

  test('fails if target already has a primary status condition', () => {
    const defender = makeYawnMon({ status: { [STATUS.SLEEP]: 0, [STATUS.BURN]: 1, [STATUS.POISON]: 0, [STATUS.FROZEN]: 0, [STATUS.PARALYZE]: 0, [STATUS.TOXIC]: 0 } });
    const result = effect(makeMon(), defender, missInfo());
    expect(result.message).toContain('failed');
    expect(defender.volatileStatus.yawnCounter).toBe(0);
  });

  test('fails if target is already drowsy', () => {
    const defender = makeYawnMon({ volatileStatus: { yawnCounter: 1 } });
    const result = effect(makeMon(), defender, missInfo());
    expect(result.message).toContain('failed');
  });
});

// ─── Wish ─────────────────────────────────────────────────────────────────────

describe('wish', () => {
  const effect = MOVE_EFFECTS['wish'];

  function makeWishUser(overrides = {}) {
    return {
      getName: () => 'WisherMon',
      maxHp: 100,
      volatileStatus: { wishPending: null },
      ...overrides,
    };
  }

  test('sets wishPending with heal amount = floor(maxHp / 2)', () => {
    const user = makeWishUser({ maxHp: 120 });
    effect(user, makeMon(), missInfo());
    expect(user.volatileStatus.wishPending.healAmount).toBe(60);
  });

  test('sets wishPending turnsLeft to 2', () => {
    const user = makeWishUser();
    effect(user, makeMon(), missInfo());
    expect(user.volatileStatus.wishPending.turnsLeft).toBe(2);
  });

  test('returns a "made a wish" message', () => {
    const result = effect(makeWishUser(), makeMon(), missInfo());
    expect(result.message).toContain('wish');
  });

  test('fails if a wish is already pending', () => {
    const user = makeWishUser({ volatileStatus: { wishPending: { healAmount: 50, turnsLeft: 1 } } });
    const result = effect(user, makeMon(), missInfo());
    expect(result.message).toContain('failed');
  });

  test('heal amount is at least 1', () => {
    const user = makeWishUser({ maxHp: 1 });
    effect(user, makeMon(), missInfo());
    expect(user.volatileStatus.wishPending.healAmount).toBe(1);
  });
});

// ─── Magic Coat ───────────────────────────────────────────────────────────────

describe('magic coat', () => {
  const effect = MOVE_EFFECTS['magic coat'];

  test('sets magicCoat to true on the user', () => {
    const user = { getName: () => 'UserMon', volatileStatus: { magicCoat: false } };
    effect(user, makeMon(), missInfo());
    expect(user.volatileStatus.magicCoat).toBe(true);
  });

  test('returns a message containing the user name', () => {
    const user = { getName: () => 'UserMon', volatileStatus: { magicCoat: false } };
    const result = effect(user, makeMon(), missInfo());
    expect(result.message).toContain('UserMon');
  });
});

// ─── Attract ──────────────────────────────────────────────────────────────────

describe('attract', () => {
  const effect = MOVE_EFFECTS['attract'];

  function makeAttrMon(gender, infatuated = false) {
    return {
      getName: () => `${gender}Mon`,
      gender,
      volatileStatus: { infatuated },
    };
  }

  test('infatuates the defender when genders are opposite (M→F)', () => {
    const attacker = makeAttrMon('MALE');
    const defender = makeAttrMon('FEMALE');
    effect(attacker, defender, missInfo());
    expect(defender.volatileStatus.infatuated).toBe(true);
  });

  test('infatuates the defender when genders are opposite (F→M)', () => {
    const attacker = makeAttrMon('FEMALE');
    const defender = makeAttrMon('MALE');
    effect(attacker, defender, missInfo());
    expect(defender.volatileStatus.infatuated).toBe(true);
  });

  test('returns a "fell in love" message on success', () => {
    const result = effect(makeAttrMon('MALE'), makeAttrMon('FEMALE'), missInfo());
    expect(result.message).toContain('fell in love');
  });

  test('fails if both are the same gender', () => {
    const result = effect(makeAttrMon('MALE'), makeAttrMon('MALE'), missInfo());
    expect(result.message).toContain('failed');
    expect(makeAttrMon('MALE').volatileStatus.infatuated).toBe(false);
  });

  test('fails if the attacker is genderless', () => {
    const result = effect(makeAttrMon('GENDERLESS'), makeAttrMon('FEMALE'), missInfo());
    expect(result.message).toContain('failed');
  });

  test('fails if the defender is genderless', () => {
    const result = effect(makeAttrMon('MALE'), makeAttrMon('GENDERLESS'), missInfo());
    expect(result.message).toContain('failed');
  });

  test('fails if either gender is missing', () => {
    const noGender = { getName: () => 'NullMon', gender: null, volatileStatus: { infatuated: false } };
    const result = effect(noGender, makeAttrMon('FEMALE'), missInfo());
    expect(result.message).toContain('failed');
  });

  test('fails if the defender is already infatuated', () => {
    const result = effect(makeAttrMon('MALE'), makeAttrMon('FEMALE', true), missInfo());
    expect(result.message).toContain('failed');
  });
});

// ─── Rest ─────────────────────────────────────────────────────────────────────

describe('rest', () => {
  const effect = MOVE_EFFECTS['rest'];

  function makeRestUser(overrides = {}) {
    return {
      currentHp: 50,
      maxHp: 100,
      getName: () => 'UserMon',
      status: {
        [STATUS.SLEEP]: 0, [STATUS.POISON]: 0, [STATUS.BURN]: 0,
        [STATUS.FROZEN]: 0, [STATUS.PARALYZE]: 0, [STATUS.TOXIC]: 0,
      },
      modifiers: {},
      ...overrides,
    };
  }

  test('restores the user to full HP', () => {
    const user = makeRestUser();
    effect(user, makeMon(), missInfo());
    expect(user.currentHp).toBe(user.maxHp);
  });

  test('sets sleep to exactly 2 turns', () => {
    const user = makeRestUser();
    effect(user, makeMon(), missInfo());
    expect(user.status[STATUS.SLEEP]).toBe(2);
  });

  test('returns a message containing the user name', () => {
    const user = makeRestUser();
    const result = effect(user, makeMon(), missInfo());
    expect(result.message).toContain('UserMon');
  });

  test('clears an existing burn before sleeping', () => {
    const user = makeRestUser({ status: { [STATUS.SLEEP]: 0, [STATUS.BURN]: 1, [STATUS.POISON]: 0, [STATUS.FROZEN]: 0, [STATUS.PARALYZE]: 0, [STATUS.TOXIC]: 0 }, modifiers: { burn: true } });
    effect(user, makeMon(), missInfo());
    expect(user.status[STATUS.BURN]).toBe(0);
    expect(user.modifiers.burn).toBe(false);
  });

  test('clears an existing poison before sleeping', () => {
    const user = makeRestUser({ status: { [STATUS.SLEEP]: 0, [STATUS.BURN]: 0, [STATUS.POISON]: 1, [STATUS.FROZEN]: 0, [STATUS.PARALYZE]: 0, [STATUS.TOXIC]: 0 } });
    effect(user, makeMon(), missInfo());
    expect(user.status[STATUS.POISON]).toBe(0);
    expect(user.status[STATUS.SLEEP]).toBe(2);
  });

  test('fails if the user is already asleep', () => {
    const user = makeRestUser({ status: { [STATUS.SLEEP]: 2, [STATUS.BURN]: 0, [STATUS.POISON]: 0, [STATUS.FROZEN]: 0, [STATUS.PARALYZE]: 0, [STATUS.TOXIC]: 0 }, currentHp: 50 });
    const result = effect(user, makeMon(), missInfo());
    expect(result.message).toContain('failed');
    expect(user.currentHp).toBe(50); // HP unchanged
  });

  test('fails if the user is already at full HP', () => {
    const user = makeRestUser({ currentHp: 100, maxHp: 100 });
    const result = effect(user, makeMon(), missInfo());
    expect(result.message).toContain('failed');
    expect(user.status[STATUS.SLEEP]).toBe(0); // not put to sleep
  });
});

// ─── Encore ───────────────────────────────────────────────────────────────────

describe('encore', () => {
  const effect = MOVE_EFFECTS['encore'];

  function makeEncoreDefender(overrides = {}) {
    return {
      getName: () => 'DefenderMon',
      lastUsedMove: { name: 'Tackle', pp: { current: 35 } },
      volatileStatus: { encored: null },
      ...overrides,
    };
  }

  test('sets encored on the defender when conditions are met', () => {
    const defender = makeEncoreDefender();
    effect(makeMon(), defender, missInfo());
    expect(defender.volatileStatus.encored).not.toBeNull();
    expect(defender.volatileStatus.encored.move.name).toBe('Tackle');
  });

  test('turnsLeft is between 2 and 6 inclusive', () => {
    const results = new Set();
    for (let i = 0; i < 200; i++) {
      const defender = makeEncoreDefender();
      effect(makeMon(), defender, missInfo());
      results.add(defender.volatileStatus.encored.turnsLeft);
    }
    expect(Math.min(...results)).toBeGreaterThanOrEqual(2);
    expect(Math.max(...results)).toBeLessThanOrEqual(6);
  });

  test('returns a message containing the defender name', () => {
    const result = effect(makeMon(), makeEncoreDefender(), missInfo());
    expect(result.message).toContain('DefenderMon');
  });

  test('fails if the defender has no last move', () => {
    const defender = makeEncoreDefender({ lastUsedMove: null });
    const result = effect(makeMon(), defender, missInfo());
    expect(result.message).toContain('failed');
    expect(defender.volatileStatus.encored).toBeNull();
  });

  test('fails if the last move was Encore', () => {
    const defender = makeEncoreDefender({
      lastUsedMove: { name: 'Encore', pp: { current: 5 } },
    });
    const result = effect(makeMon(), defender, missInfo());
    expect(result.message).toContain('failed');
    expect(defender.volatileStatus.encored).toBeNull();
  });

  test('fails if the last move has 0 PP', () => {
    const defender = makeEncoreDefender({
      lastUsedMove: { name: 'Tackle', pp: { current: 0 } },
    });
    const result = effect(makeMon(), defender, missInfo());
    expect(result.message).toContain('failed');
    expect(defender.volatileStatus.encored).toBeNull();
  });

  test('fails if the defender is already encored', () => {
    const move = { name: 'Tackle', pp: { current: 5 } };
    const defender = makeEncoreDefender({
      volatileStatus: { encored: { move, turnsLeft: 3 } },
    });
    const result = effect(makeMon(), defender, missInfo());
    expect(result.message).toContain('failed');
  });

  test('applies regardless of damage (status move — damage is 0)', () => {
    const defender = makeEncoreDefender();
    effect(makeMon(), defender, missInfo()); // missInfo() returns damage:0
    expect(defender.volatileStatus.encored).not.toBeNull();
  });
});

// ─── Leech Seed ───────────────────────────────────────────────────────────────

describe('leech seed', () => {
  const effect = MOVE_EFFECTS['leech seed'];

  function makeLeechDefender(overrides = {}) {
    return {
      getName: () => 'DefenderMon',
      volatileStatus: { leechSeed: false },
      ...overrides,
    };
  }

  test('sets leechSeed to true on the defender', () => {
    const defender = makeLeechDefender();
    effect(makeMon(), defender, missInfo());
    expect(defender.volatileStatus.leechSeed).toBe(true);
  });

  test('returns a message containing the defender name', () => {
    const result = effect(makeMon(), makeLeechDefender(), missInfo());
    expect(result.message).toContain('DefenderMon');
  });

  test('returns an "already seeded" message if already seeded', () => {
    const defender = makeLeechDefender({ volatileStatus: { leechSeed: true } });
    const result = effect(makeMon(), defender, missInfo());
    expect(result.message).toContain('already seeded');
  });

  test('does not re-seed a Pokémon that is already seeded', () => {
    const defender = makeLeechDefender({ volatileStatus: { leechSeed: true } });
    effect(makeMon(), defender, missInfo());
    expect(defender.volatileStatus.leechSeed).toBe(true); // unchanged, still true
  });

  test('applies regardless of damage (status move — damage is 0)', () => {
    const defender = makeLeechDefender();
    effect(makeMon(), defender, missInfo());
    expect(defender.volatileStatus.leechSeed).toBe(true);
  });
});

// ─── Entry hazards ────────────────────────────────────────────────────────────

describe('spikes', () => {
  const effect = MOVE_EFFECTS['spikes'];

  test('returns setHazard: spikes signal', () => {
    const result = effect(makeMon(), makeMon(), missInfo());
    expect(result).toEqual({ setHazard: 'spikes' });
  });

  test('fires regardless of damage (status move)', () => {
    const result = effect(makeMon(), makeMon(), hitInfo(0));
    expect(result.setHazard).toBe('spikes');
  });
});

describe('toxic spikes', () => {
  const effect = MOVE_EFFECTS['toxic spikes'];

  test('returns setHazard: toxicSpikes signal', () => {
    const result = effect(makeMon(), makeMon(), missInfo());
    expect(result).toEqual({ setHazard: 'toxicSpikes' });
  });

  test('fires regardless of damage (status move)', () => {
    const result = effect(makeMon(), makeMon(), hitInfo(0));
    expect(result.setHazard).toBe('toxicSpikes');
  });
});

describe('stealth rock', () => {
  const effect = MOVE_EFFECTS['stealth rock'];

  test('returns setHazard: stealthRock signal', () => {
    const result = effect(makeMon(), makeMon(), missInfo());
    expect(result).toEqual({ setHazard: 'stealthRock' });
  });

  test('fires regardless of damage (status move)', () => {
    const result = effect(makeMon(), makeMon(), hitInfo(0));
    expect(result.setHazard).toBe('stealthRock');
  });
});

// ─── healHp (Recover / Soft-Boiled / Milk Drink / Slack Off) ─────────────────

describe('recover (healHp 50%)', () => {
  const effect = MOVE_EFFECTS['recover'];

  test('heals floor(maxHp * 0.5) HP', () => {
    const attacker = { ...makeMon(), currentHp: 20, maxHp: 100 };
    effect(attacker, makeMon(), hitInfo(0));
    expect(attacker.currentHp).toBe(70);
  });

  test('heals at least 1 HP when maxHp rounds down to 0', () => {
    const attacker = { ...makeMon(), currentHp: 0, maxHp: 1 };
    effect(attacker, makeMon(), hitInfo(0));
    expect(attacker.currentHp).toBe(1);
  });

  test('does not exceed maxHp', () => {
    const attacker = { ...makeMon(), currentHp: 90, maxHp: 100 };
    effect(attacker, makeMon(), hitInfo(0));
    expect(attacker.currentHp).toBe(100);
  });

  test('returns "recovered HP" message', () => {
    const attacker = { ...makeMon(), currentHp: 20, maxHp: 100 };
    const result = effect(attacker, makeMon(), hitInfo(0));
    expect(result.message).toContain('recovered HP');
  });

  test('message names the attacker (user), not the defender', () => {
    const attacker = { ...makeMon(), getName: () => 'Chansey', currentHp: 20, maxHp: 100 };
    const defender = { ...makeMon(), getName: () => 'Foe' };
    const result = effect(attacker, defender, hitInfo(0));
    expect(result.message).toContain('Chansey');
    expect(result.message).not.toContain('Foe');
  });

  test('fails if already at full HP', () => {
    const attacker = { ...makeMon(), currentHp: 100, maxHp: 100 };
    const result = effect(attacker, makeMon(), hitInfo(0));
    expect(result.message).toContain('failed');
    expect(attacker.currentHp).toBe(100);
  });
});

// ─── Registry coverage ────────────────────────────────────────────────────────

describe('MOVE_EFFECTS registry', () => {
  test('all registered entries are functions', () => {
    Object.entries(MOVE_EFFECTS).forEach(([name, fn]) => {
      expect(typeof fn).toBe('function');
    });
  });

  test('returns undefined for unknown move names', () => {
    expect(MOVE_EFFECTS['hyper beam']).toBeUndefined();
  });
});
