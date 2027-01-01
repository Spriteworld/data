import FakeRng from './FakeRng.js';
import { battlerIndexOf, compareFieldIndex, sideOfIndex, slotOfIndex, isAdjacentIndex } from '../../battleEnums.js';
import { changeStage, applyStatStage } from '../statStages.js';
import { isStatusImmuneByType } from '../status.js';
import { normalizeKey } from '../util.js';
import { abilityStatDelta } from '../abilityDamage.js';
import applyAbAttrs from '../../abilities/applyAbAttrs.js';
import { isGrounded } from '../grounded.js';
import { TERRAINS } from '../../fieldConditions.js';
import { getHeldItem } from '../../items/held/heldItems.js';
import { weatherChangeBlocked } from '../../weather.js';

const STAGE_KEYS = ['attack', 'defense', 'spAttack', 'spDefense', 'speed', 'special', 'accuracy', 'evasion'];

/**
 * In-memory implementation of the battle context port for attr/ability/item unit tests.
 * Every state change is also recorded in `log` as [method, ...args].
 *
 * @example
 *   const ctx = new FakeBattleContext({ generation: 3, rng: [0] });
 *   const user = ctx.addBattler({ index: 0, types: ['FIRE'] });
 *   const foe = ctx.addBattler({ index: 1, hp: 50 });
 *   new BurnAttr().apply({ ctx, user, target: foe });
 *   expect(foe.status).toBe('BURNED');
 *
 *   // Any layout: place by side and slot (a horde's fifth foe is index 9).
 *   const fifth = ctx.addBattler({ side: 'enemy', slot: 4 });
 *
 * @implements {import('../context.js').BattleContextPort}
 */
export default class FakeBattleContext {
  /**
   * @param {{generation?: number|object, rng?: number[]|{int:Function}, weather?: string|null, terrain?: string|null, uproar?: boolean, lastMoveDamage?: number,
   *   battleType?: 'wild'|'trainer', canFlee?: boolean, crit?: boolean, damageRoll?: number,
   *   adjacency?: 'all'|'line', slotsPerSide?: number}} [opts] - adjacency `line` (triples) with slotsPerSide (default 3)
   */
  constructor(opts = {}) {
    this.generation = opts.generation ?? 3;
    /** Battle features (a withFeatures object), when a test sets them; attrs use `ctx.rules ?? ctx.generation`. */
    this.rules = opts.rules;
    this.rng = Array.isArray(opts.rng) || opts.rng === undefined ? new FakeRng(opts.rng ?? []) : opts.rng;
    this.weather = opts.weather ?? null;
    this.terrain = opts.terrain ?? null;
    this.uproar = opts.uproar ?? false;
    this.lastMoveDamage = opts.lastMoveDamage ?? 0;
    this.battleType = opts.battleType ?? 'wild';
    this.adjacency = opts.adjacency ?? 'all';
    this.slotsPerSide = opts.slotsPerSide ?? 3;
    /** Teleport / Roar can end the battle; unset means "a wild battle" (false: a boss battle). */
    this.canFlee = opts.canFlee;
    /** Result of every `rollCrit` call. */
    this.critResult = opts.crit ?? false;
    /** Result of every `damageRoll` call (Gen 1/2 random factor). */
    this.damageRollValue = opts.damageRoll ?? 255;
    /** Side of the battler that left and ended the battle (Roar's target, Teleport's user), or null. */
    this.endedBy = null;
    this.coins = 0;
    /** Amulet Coin: the prize money is doubled. */
    this.prizeDoubled = false;
    this.battlers = new Map();
    this.sideConditions = { player: {}, enemy: {} };
    /** battler index → { effect: state } (Future Sight, Wish) */
    this.slotEffects = {};
    this.fieldConditions = {};
    this.queuedMoves = [];
    this.messages = [];
    /** [battlerIndex, abilityKey] for every `showAbility` call. */
    this.shownAbilities = [];
    /** What carries over between moves (BattleContext.memory). */
    this.memory = opts.memory ?? {};
    this.turnNumber = opts.turnNumber ?? 1;
    this.log = [];
  }

  // ─── Setup ────────────────────────────────────────────────────────────────

  /**
   * Add a battler. Unspecified fields get neutral defaults (L50, 100 in every stat).
   * Position: `index`, or `side` ('player' / 'enemy') plus `slot` (default 0); with neither, the next
   * index in order (0, 1, 2, 3 …). `side` and `slot` are derived from the index.
   * @param {Partial<import('../context.js').BattlerView> & {tags?: Object.<string, any>}} spec
   */
  addBattler(spec = {}) {
    const index = FakeBattleContext.indexFor(spec, this.battlers.size);
    if (this.battlers.has(index)) throw new Error(`FakeBattleContext: battler index ${index} is taken`);
    const b = {
      species: 'TESTMON',
      level: 50,
      maxHp: 100,
      types: ['NORMAL'],
      ability: null,
      nature: null,
      knockedOff: false,
      usedItem: null,
      status: null,
      moveIds: [],
      turnsOnField: 0,
      firstTurnOut: true,
      isFirstTurn: false,
      form: null,
      weight: 50,
      friendship: 70,
      gender: 'MALE',
      ivs: { hp: 31, attack: 31, defense: 31, speed: 31, spAttack: 31, spDefense: 31 },
      hitThisTurnBy: [],
      lastHitMoveType: null,
      actedThisTurn: false,
      lastMoveId: null,
      lastTakenMoveId: null,
      /** Fake-only: move id lists of the battler's other party members (Assist). */
      partyMoves: [],
      /** Fake-only: restriction reason by move slot (Sleep Talk). */
      restrictions: {},
      turnDamage: { physical: 0, physicalBy: null, special: 0, specialBy: null },
      baseStats: { hp: 100, attack: 100, defense: 100, spAttack: 100, spDefense: 100, speed: 100 },
      /** Fake-only: how many benched party members can come in (Roar, Baton Pass). */
      replacements: 0,
      /** Fake-only: party views in order (Beat Up); defaults to the battler alone. */
      party: null,
      /** Fake-only: the view `forceSwitch` brings in (defaults to a stub REPLACEMENT). */
      incoming: null,
      ...spec,
      // The position always comes from the index (a spec's `side: 1` or `slot` only picks the index).
      index,
      side: sideOfIndex(index) === 0 ? 'player' : 'enemy',
      slot: slotOfIndex(index),
      stats: { attack: 100, defense: 100, spAttack: 100, spDefense: 100, speed: 100, special: 100, ...spec.stats },
      stages: Object.fromEntries(STAGE_KEYS.map(k => [k, spec.stages?.[k] ?? 0])),
      tags: { ...spec.tags },
    };
    b.hp = spec.hp ?? b.maxHp;
    // `item` is the held item id; `holdEffect` / `holdParam` come from data's held-item table.
    // A spec with only `holdEffect` uses it as the item (a raw key like 'SMOKE_BALL' still works).
    delete b.holdEffect;
    delete b.holdParam;
    b.item = spec.item ?? spec.holdEffect ?? null;
    Object.defineProperty(b, 'holdEffect', {
      get: () => (b.item ? getHeldItem(b.item, this.generation)?.holdEffect ?? String(b.item).toUpperCase() : null),
      enumerable: true,
    });
    Object.defineProperty(b, 'holdParam', {
      get: () => spec.holdParam ?? getHeldItem(b.item, this.generation)?.param ?? 0,
      enumerable: true,
    });
    // Move slots default to the move ids with 10 PP each.
    b.moveSlots = (spec.moveSlots ?? b.moveIds.map(id => ({ id, pp: 10, maxPp: 10 }))).map(m => ({ maxPp: m.pp, ...m }));
    if (!spec.moveIds) b.moveIds = b.moveSlots.map(m => m.id);
    Object.defineProperty(b, 'fainted', { get: () => b.hp <= 0, enumerable: true });
    b.hasTag = tag => tag in b.tags;
    b.getTag = tag => b.tags[tag];
    b.staged = stat => applyStatStage(b.stats[stat], b.stages[stat] ?? 0, this.generation);
    b.canUseItem ??= true;
    b.usedMoveIds ??= [];
    this.battlers.set(index, b);
    return b;
  }

  // ─── Views ────────────────────────────────────────────────────────────────

  battler(index) { return this.battlers.get(index); }

  /** Every battler on the field (fainted too), in field order. */
  fieldOrder() { return [...this.battlers.values()].sort((x, y) => compareFieldIndex(x.index, y.index)); }

  allies(b) { return this.fieldOrder().filter(x => x.side === b.side && x !== b && !x.fainted); }

  opponents(b) { return this.fieldOrder().filter(x => x.side !== b.side && !x.fainted); }

  isAdjacent(a, b) { return isAdjacentIndex(a.index, b.index, this.adjacency, this.slotsPerSide); }

  /** Battler index for an `addBattler` spec. */
  static indexFor(spec, next) {
    if (spec.index !== undefined) return spec.index;
    if (spec.side === undefined) return next;
    const side = spec.side === 'enemy' || spec.side === 1 ? 1 : 0;
    return battlerIndexOf(side, spec.slot ?? 0);
  }

  // ─── Mutations ────────────────────────────────────────────────────────────

  damage(target, amount, opts = {}) {
    const lost = Math.max(0, Math.min(target.hp, Math.floor(amount)));
    target.hp -= lost;
    this.log.push(['damage', target.index, lost, opts.cause ?? null]);
    return lost;
  }

  heal(target, amount, opts = {}) {
    const gained = Math.max(0, Math.min(target.maxHp - target.hp, Math.floor(amount)));
    target.hp += gained;
    this.log.push(['heal', target.index, gained, opts.cause ?? null]);
    return gained;
  }

  trySetStatus(target, status, opts = {}) {
    if (target.fainted) return false;
    // pokeemerald SetMoveEffect: ability immunities come before the "already statused" check.
    if (this.abilityBlocks('preStatus', target, { status, ...this.effectParams(opts) })) return false;
    if (target.status) return false;
    if (status === 'SLEEP' && this.uproar) return false;
    // Safeguard, then type immunity: BattleContext's order.
    if (!opts.byAbility && this.sideConditions[target.side].SAFEGUARD && opts.source && opts.source.side !== target.side) return false;
    const kind = statusKind(status);
    if (!opts.ignoreImmunity && isStatusImmuneByType(kind, target.types, this.generation, { moveType: opts.fromSecondary ? opts.moveType : undefined })) return false;
    if (opts.showAbility) this.showAbility(opts.source, opts.sourceAbility);
    target.status = status;
    if (opts.turns !== undefined) target.statusTurns = opts.turns;
    this.log.push(['status', target.index, status]);
    return true;
  }

  cureStatus(target, opts = {}) {
    if (!target.status) return false;
    target.status = null;
    this.log.push(['cureStatus', target.index]);
    return true;
  }

  changeStatStages(target, changes, opts = {}) {
    const applied = {};
    const dropParams = { ...this.effectParams(opts), certain: !!opts.self || !!opts.certain, messageShown: false };
    const abilities = [target.ability, target.passive].filter(Boolean);
    let dropped = false;
    for (const [stat, nominal] of Object.entries(changes)) {
      // Simple / Contrary first, then Mist and the drop blockers (pokeemerald-expansion ChangeStatBuffs; BattleContext too).
      const delta = abilityStatDelta(nominal, abilities, this.rules ?? this.generation);
      const blockedByMist = delta < 0 && !opts.self && !opts.ignoreMist && this.sideConditions[target.side].MIST;
      if (blockedByMist) { applied[stat] = 0; continue; }
      const byOther = delta < 0 && !opts.self && opts.source && opts.source !== target;
      if (byOther && this.abilityBlocks('preStatDrop', target, Object.assign(dropParams, { stat }))) { applied[stat] = 0; continue; }
      const { stage, changed } = changeStage(target.stages[stat] ?? 0, delta);
      target.stages[stat] = stage;
      applied[stat] = changed;
      if (changed < 0 && byOther) dropped = true;
    }
    this.log.push(['stages', target.index, applied]);
    // Defiant: once per call that another battler's effect lowered something.
    if (dropped && !target.fainted) this.abilityBlocks('afterStatDrop', target, { source: opts.source, stats: applied });
    return applied;
  }

  resetStatStages(target) {
    for (const k of STAGE_KEYS) target.stages[k] = 0;
    this.log.push(['resetStages', target.index]);
  }

  addTag(target, tag, state = {}, opts = {}) {
    if (opts.source && opts.source !== target && this.abilityBlocks('preTag', target, { tag, ...this.effectParams(opts) })) return false;
    if (tag in target.tags) return false;
    const safeguarded = !opts.byAbility && ['CONFUSED', 'DROWSY'].includes(tag) && this.sideConditions[target.side].SAFEGUARD;
    if (safeguarded && opts.source && opts.source.side !== target.side) return false;
    target.tags[tag] = state;
    this.log.push(['addTag', target.index, tag]);
    return true;
  }

  removeTag(target, tag, opts = {}) {
    if (!(tag in target.tags)) return false;
    delete target.tags[tag];
    this.log.push(['removeTag', target.index, tag]);
    return true;
  }

  updateTag(target, tag, state) {
    if (state === null) delete target.tags[tag];
    else target.tags[tag] = state;
  }

  /** Raw field weather and its turns (null = permanent), even while suppressed. */
  get fieldWeather() {
    return { weather: this.weather, turns: this.weatherTurns ?? null };
  }

  setWeather(weather, opts = {}) {
    // Only a primal weather replaces a primal weather (the battle engine's BattleContext.setWeather).
    if (weatherChangeBlocked(this.weather, weather)) return false;
    const sameTemporary = this.weather === weather && opts.replaceTemporary && this.weatherTurns != null;
    if (this.weather === weather && !sameTemporary) return false;
    this.weather = weather;
    this.weatherTurns = opts.turns ?? null;
    this.log.push(['weather', weather]);
    return true;
  }

  addSideCondition(side, condition, state = {}) {
    const cur = this.sideConditions[side][condition];
    if (cur && state.layers && (cur.layers ?? 1) < (state.maxLayers ?? 1)) {
      cur.layers = (cur.layers ?? 1) + 1;
      this.log.push(['side', side, condition, cur.layers]);
      return true;
    }
    if (cur) return false;
    const { maxLayers, ...rest } = state;
    this.sideConditions[side][condition] = rest;
    this.log.push(['side', side, condition]);
    return true;
  }

  removeSideCondition(side, condition, opts = {}) {
    if (!(condition in this.sideConditions[side])) return false;
    delete this.sideConditions[side][condition];
    this.log.push(['sideEnd', side, condition]);
    return true;
  }

  addSlotEffect(index, effect, state = {}, opts = {}) {
    const slot = (this.slotEffects[index] ??= {});
    if (slot[effect]) return false;
    slot[effect] = { ...state, sourceIndex: opts.source?.index ?? null };
    this.log.push(['slot', index, effect]);
    return true;
  }

  slotEffect(index, effect) {
    return this.slotEffects[index]?.[effect];
  }

  setTypes(target, types) {
    if (target.teraType) return false;
    target.types = [...types];
    this.log.push(['types', target.index, [...types]]);
    return true;
  }

  setStatStages(target, stages) {
    for (const [k, v] of Object.entries(stages)) target.stages[k] = v;
    this.log.push(['setStages', target.index, { ...stages }]);
  }

  cureTeam(side, opts = {}) {
    for (const b of this.battlers.values()) if (b.side === side) b.status = null;
    this.log.push(['cureTeam', side]);
  }

  reducePp(target, slot, amount) {
    const m = target.moveSlots[slot];
    if (!m) return 0;
    const lost = Math.max(0, Math.min(m.pp, amount));
    m.pp -= lost;
    this.log.push(['reducePp', target.index, slot, lost]);
    return lost;
  }

  restorePp(target, slot, amount) {
    const m = target.moveSlots[slot];
    if (!m) return 0;
    const gained = Math.max(0, Math.min(m.maxPp - m.pp, Math.floor(amount)));
    m.pp += gained;
    this.log.push(['restorePp', target.index, slot, gained]);
    return gained;
  }

  scatterCoins(amount) {
    this.coins += amount;
    this.log.push(['coins', amount]);
  }

  addFieldCondition(condition, state = {}) {
    if (condition in this.fieldConditions) return false;
    if (TERRAINS.includes(condition)) for (const t of TERRAINS) delete this.fieldConditions[t];
    this.fieldConditions[condition] = state;
    this.log.push(['field', condition]);
    return true;
  }

  fieldCondition(condition) { return this.fieldConditions[condition] ?? null; }

  get fieldTerrain() { return TERRAINS.find(t => t in this.fieldConditions) ?? null; }

  removeFieldCondition(condition) {
    if (!(condition in this.fieldConditions)) return false;
    delete this.fieldConditions[condition];
    this.log.push(['fieldEnd', condition]);
    return true;
  }

  sideCondition(side, condition) { return this.sideConditions[side][condition] ?? null; }

  swapSideConditions(list) {
    const { player, enemy } = this.sideConditions;
    for (const c of list) {
      const [a, b] = [player[c], enemy[c]];
      delete player[c];
      delete enemy[c];
      if (b) player[c] = b;
      if (a) enemy[c] = a;
    }
    this.log.push(['swapSides']);
  }

  activeBattlers() { return this.fieldOrder().filter(b => !b.fainted); }

  isGrounded(b) { return isGrounded(b, { gravity: 'GRAVITY' in this.fieldConditions }); }

  speedOf(b) { return b.staged('speed'); }

  setStats(b, stats) {
    Object.assign(b.stats, stats);
    this.log.push(['setStats', b.index, { ...stats }]);
  }

  eatBerry(b, item) {
    b.ateBerry = true;
    this.log.push(['eatBerry', b.index, item]);
  }

  /** The move a battler has still to use this turn (Fake: `queued`, a MoveDef). */
  queuedMove(b) { return b.queued ?? null; }

  /** The foe the user's move is aimed at (Fake: `aim`, else the first foe). */
  commandTarget(b) { return b.aim ?? this.opponents(b)[0] ?? null; }

  moveNext(b) { return this.reorder('moveNext', b); }

  moveLast(b) { return this.reorder('moveLast', b); }

  reorder(name, b) {
    if (!b.queued) return false;
    this.log.push([name, b.index]);
    return true;
  }

  moveUp(b, moveId) { this.log.push(['moveUp', b.index, moveId]); }

  instruct(b) {
    this.log.push(['instruct', b.index]);
    return true;
  }

  swapWithAlly(b) {
    if (!this.allies(b).length) return false;
    this.log.push(['swapWithAlly', b.index]);
    return true;
  }

  pivot(b) {
    if (!this.hasReplacement(b)) return false;
    this.log.push(['pivot', b.index]);
    return true;
  }

  releaseSkyDrop(b) {
    if (!b) return;
    delete b.tags.SKY_DROPPED;
    delete b.tags.SEMI_INVULNERABLE;
    this.log.push(['releaseSkyDrop', b.index]);
  }

  forceSwitch(target) {
    if (!this.hasReplacement(target)) return null;
    target.replacements -= 1;
    this.log.push(['forceSwitch', target.index]);
    const incoming = target.incoming ?? { index: target.index, side: target.side, species: 'REPLACEMENT', name: 'REPLACEMENT' };
    this.message('draggedOut', { pokemon: incoming });
    return incoming;
  }

  hasReplacement(b) { return b.replacements > 0; }

  endBattle(b) {
    this.endedBy = b.side;
    this.log.push(['endBattle', b.index]);
  }

  batonPass(b) {
    this.log.push(['batonPass', b.index]);
  }

  partyMembers(b) { return b.party ?? [b]; }

  rollCrit(user, target) {
    this.log.push(['rollCrit', user.index, target.index]);
    return this.critResult;
  }

  damageRoll() { return this.damageRollValue; }

  moveRestriction(b, slotIndex) {
    const slot = b.moveSlots[slotIndex];
    if (!slot) return 'pp';
    return b.restrictions[slotIndex] ?? (slot.pp <= 0 ? 'pp' : null);
  }

  partyMoveIds(b) { return b.partyMoves.flat(); }

  setMoveSlot(b, slotIndex, moveId, opts = {}) {
    b.moveSlots[slotIndex] = { id: moveId, pp: opts.pp, maxPp: opts.maxPp ?? opts.pp };
    b.moveIds = b.moveSlots.map(m => m.id);
    this.log.push(['setMoveSlot', b.index, slotIndex, moveId, opts.pp, !!opts.permanent]);
  }

  transform(b, target, opts = {}) {
    b.species = target.species;
    b.types = [...target.types];
    b.ability = target.ability;
    b.stats = { ...target.stats };
    b.stages = { ...target.stages };
    b.moveSlots = opts.moves.map(m => ({ ...m, maxPp: m.pp }));
    b.moveIds = b.moveSlots.map(m => m.id);
    b.tags.TRANSFORMED = { targetIndex: target.index };
    delete b.tags.DISABLED;
    this.log.push(['transform', b.index, target.index]);
  }

  showAbility(b, ability) {
    this.shownAbilities.push([b.index, ability ?? b.ability]);
  }

  changeForm(b, form) {
    b.form = form;
    this.log.push(['form', b.index, form]);
  }

  setAbility(b, ability) {
    b.ability = ability;
    this.log.push(['setAbility', b.index, ability]);
  }

  setItem(b, item, opts = {}) {
    b.item = item ?? null;
    if (opts.knockedOff) b.knockedOff = true;
    if (opts.recycled) b.usedItem = null;
    this.log.push(['setItem', b.index, b.item, opts.knockedOff ? 'knockOff' : opts.permanent ? 'permanent' : 'battle']);
  }

  consumeItem(b, opts = {}) {
    const item = b.item;
    if (!item) return;
    if (opts.eaten !== false && /_BERRY$/i.test(item)) b.ateBerry = true;
    b.item = null;
    b.usedItem = item;
    this.log.push(['consumeItem', b.index, item]);
  }

  doublePrize() {
    this.prizeDoubled = true;
    this.log.push(['doublePrize']);
  }

  queueMove(user, moveId, opts = {}) {
    this.queuedMoves.push({ user: user.index, moveId, target: opts.target ?? null });
    this.log.push(['queueMove', user.index, moveId]);
  }

  message(key, params = {}) {
    this.messages.push({ key, params });
  }

  // ─── Ability hooks (as the engine runs them) ──────────────────────────────

  /** Shared preStatus / preTag / preStatDrop params from a ctx call's opts. */
  effectParams(opts) {
    return {
      source: opts.source ?? null,
      announce: !opts.fromSecondary || !!opts.certain || !!opts.announceFailure,
      secondary: !!opts.fromSecondary,
      byAbility: !!opts.byAbility,
      sourceAbility: opts.sourceAbility ?? null,
    };
  }

  /** Run a blocking ability hook on `holder`; true when an attr applied (the effect is stopped). */
  abilityBlocks(hook, holder, params) {
    if (!holder.ability && !holder.passive) return false;
    const p = Object.assign(params, { ctx: this, holder });
    const main = !!holder.ability && applyAbAttrs(hook, p, holder.ability);
    return (!p.blocked && !!holder.passive && holder.passive !== holder.ability && applyAbAttrs(hook, p, holder.passive)) || main;
  }
}

function statusKind(status) {
  const s = normalizeKey(status);
  if (['BURN', 'BURNED', 'BRN'].includes(s)) return 'BURN';
  if (['FREEZE', 'FROZEN', 'FRZ'].includes(s)) return 'FREEZE';
  if (['PARALYZE', 'PARALYZED', 'PAR'].includes(s)) return 'PARALYZE';
  if (['TOXIC', 'TOX', 'BADLY_POISONED'].includes(s)) return 'TOXIC';
  if (['POISON', 'POISONED', 'PSN'].includes(s)) return 'POISON';
  if (['SLEEP', 'SLP', 'ASLEEP'].includes(s)) return 'SLEEP';
  return s;
}
