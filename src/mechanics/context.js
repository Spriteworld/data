/**
 * The battle context port. Move/ability/item attrs in data/ never touch engine state
 * directly: they read battlers through `BattlerView`s and change things through a
 * `BattleContextPort`. battle's BattleContext implements it for real battles;
 * ./testing/FakeBattleContext.js implements it for unit tests.
 *
 * This file only holds JSDoc typedefs.
 */

/**
 * Read-only view of a battler. Getters return current (in-battle) values.
 * @typedef {object} BattlerView
 * @property {number}   index        - Battler index, `slot * 2 + side` (0 P0, 1 E0, 2 P1, 3 E1; gaps when the
 *   sides have different slot counts). Decode it with `sideOfIndex` / `slotOfIndex`, never `% 2`
 * @property {'player'|'enemy'} side
 * @property {number}   slot         - Position on its side (0 = left)
 * @property {string}   species
 * @property {{hp:number, attack:number, defense:number, spAttack:number, spDefense:number, speed:number}} baseStats - Species base stats (Beat Up)
 * @property {number}   level
 * @property {number}   hp
 * @property {number}   maxHp
 * @property {string[]} types
 * @property {string|null} ability   - Upper-snake ability key (null in Gen 1–2)
 * @property {string|null} [passive] - Its PokeRogue passive's ability key
 * @property {string|null} [teraType] - Its type once Terastallized, or null
 * @property {string|null} item      - Held item id in data's snake_case ('kings_rock'), or null
 * @property {string|null} holdEffect - Its hold effect (items/held getHeldItem: 'FLINCH'), null with no item or no effect
 * @property {string|null} nature    - Upper-snake nature key ('ADAMANT'; null in Gen 1–2)
 * @property {boolean}  knockedOff    - Knock Off took its item this battle (no Thief / Trick)
 * @property {string|null} usedItem   - The last held item it used up this battle (Recycle)
 * @property {number}   [holdParam]
 * @property {string|null} status    - Non-volatile status (data STATUS value) or null
 * @property {{attack:number, defense:number, spAttack:number, spDefense:number, speed:number, special?:number}} stats - Unmodified stats
 * @property {Object.<string, number>} stages - attack, defense, spAttack, spDefense, speed, special, accuracy, evasion
 * @property {function(string): boolean} hasTag   - Volatile / battler tag check (VOLATILE key)
 * @property {function(string): any}     getTag   - Tag state or undefined
 * @property {boolean}  fainted
 * @property {number[]} moveIds
 * @property {number}   turnsOnField - Full turns since the battler came in (0 on its first turn)
 * @property {boolean}  firstTurnOut - It hasn't had a turn of its own before this one: the battle's first, or the one after it came in (Fake Out)
 * @property {boolean}  isFirstTurn  - It switched in during the current turn and hasn't yet passed an end of turn
 *   (pokeemerald `isFirstTurn`; battle-start leads and end-of-turn replacements are false at their first end of turn; Speed Boost)
 * @property {string|null} [form]    - Current form key (Castform: 'SUNNY' / 'RAINY' / 'SNOWY'; null for the base form)
 * @property {number}   weight       - kg (Low Kick)
 * @property {number}   friendship   - 0–255 (Return / Frustration)
 * @property {'GENDERLESS'|'FEMALE'|'MALE'} gender
 * @property {{hp:number, attack:number, defense:number, speed:number, spAttack:number, spDefense:number}} ivs - IVs (DVs in Gen 1/2; Hidden Power)
 * @property {number[]} hitThisTurnBy - Battler indices that damaged it this turn (Revenge)
 * @property {string|null} lastHitMoveType - Type of the last move that damaged it (Conversion 2)
 * @property {boolean}  actedThisTurn - It has used its move this turn (Helping Hand)
 * @property {{id:number, pp:number, maxPp:number}[]} moveSlots - Its moves with PP (Disable, Encore, Spite)
 * @property {number|null} [lastTakenMoveId] - Gen 3: the last MIRROR_MOVE-flagged move that affected it, by another battler (Mirror Move)
 * @property {number|null} lastMoveId - The move it last used; null after a lost turn or a switch (Disable, Encore, Torment)
 * @property {{physical:number, physicalBy:number|null, special:number, specialBy:number|null}} turnDamage - Last physical / special move hit taken this turn and its dealer (Counter, Mirror Coat, Focus Punch)
 */

/**
 * @typedef {object} BattleContextPort
 * @property {number|object} generation           - GEN_N config passed to every mechanics call
 * @property {{int:function(number, string=):number, chance:function(number, number=, string=):boolean}} rng
 *   Rolls take an optional label ('effectChance', 'sleepTurns' …) that the engine uses for test forcing.
 * @property {function(number): BattlerView} battler          - View by battler index
 * @property {function(BattlerView): BattlerView[]} allies    - Other active battlers on the same side, in field order
 * @property {function(BattlerView): BattlerView[]} opponents - Active battlers on the other side, in field order
 * @property {function(BattlerView, BattlerView): boolean} [isAdjacent] - Optional: whether two battlers are
 *   adjacent (triples, `isAdjacentIndex`); without it everyone is adjacent. Read through `adjacentTo`
 * @property {string|null} weather                 - Effective weather (null when suppressed)
 *
 * @property {function(BattlerView, number, {cause?:string, source?:BattlerView, silent?:boolean}=): number} damage
 *   Deal damage (clamped to current HP); returns the HP actually lost.
 * @property {function(BattlerView, number, {cause?:string, source?:BattlerView, silent?:boolean}=): number} heal
 *   Restore HP (clamped to max); returns the HP actually gained.
 * @property {function(BattlerView, string, {source?:BattlerView, turns?:number, fromSecondary?:boolean, moveType?:string, announceFailure?:boolean, silent?:boolean, ignoreImmunity?:boolean, certain?:boolean, byAbility?:boolean, sourceAbility?:string, showAbility?:boolean}=): boolean} trySetStatus
 *   Apply a non-volatile status; false when blocked (already statused, type/ability immunity, Safeguard …).
 *   `announceFailure` shows why it failed ("is already paralyzed!"); `silent` skips the success message.
 * @property {function(BattlerView, {silent?:boolean}=): boolean} cureStatus
 * @property {function(BattlerView, Object.<string, number>, {source?:BattlerView, self?:boolean, fromSecondary?:boolean, certain?:boolean, ignoreMist?:boolean, silent?:boolean, byAbility?:boolean}=): Object.<string, number>} changeStatStages
 *   Change stages; returns the change actually applied per stat (0 = already at the limit / blocked).
 *   The engine announces each result; a secondary change at the limit is silent.
 * @property {function(BattlerView): void} resetStatStages - Haze: set every stage to 0
 * @property {function(BattlerView, string, object=, {source?:BattlerView, moveId?:number, silent?:boolean, announceFailure?:boolean, fromSecondary?:boolean, byAbility?:boolean}=): boolean} addTag
 *   Add a volatile/battler tag; false if not added (already present or blocked)
 * @property {function(BattlerView, string, {silent?:boolean}=): boolean} removeTag
 * @property {function(BattlerView, string, object|null): void} updateTag
 *   Replace a tag's state without events (null removes it). For counters such as PROTECT_STREAK.
 * @property {function(string, {turns?:number, source?:BattlerView, replaceTemporary?:boolean}=): boolean} setWeather
 * @property {{weather:string|null, turns:number|null}} fieldWeather - The weather actually set (even while Cloud Nine / Air Lock suppress it); turns null = permanent
 * @property {function(BattlerView, string): void} showAbility - Ability popup (`ability:show` event) before an ability's message
 * @property {function(BattlerView, string|null): void} changeForm - Change form (Forecast); null = base form
 * @property {string|null} terrain                 - Battle terrain (BATTLE_TERRAIN key; Secret Power, Camouflage)
 * @property {boolean} uproar                       - A battler on the field is making an Uproar (no one can fall asleep)
 * @property {number} lastMoveDamage                - Last damage any move dealt in the battle (Gen 1 Counter)
 * @property {function('player'|'enemy', string, object=, {source?:BattlerView}=): boolean} addSideCondition
 *   - `{turns}` for screens / Mist / Safeguard; `{layers: 1, maxLayers}` stacks Spikes. False when already up / at the cap
 * @property {function('player'|'enemy', string, {silent?:boolean}=): boolean} removeSideCondition
 * @property {function(number, string, object=, {source?:BattlerView}=): boolean} addSlotEffect
 *   Per-field-position effect (SIDE_CONDITION.FUTURE_SIGHT / WISH / HEALING_WISH) on battler index `index`; it stays
 *   when the battler there switches. `{turns}` counts end-of-turns. False when one is already there
 * @property {function(number, string): object|undefined} slotEffect - Effect state on a position
 * @property {function(BattlerView, string[]): void} setTypes - Conversion / Camouflage
 * @property {function(BattlerView, Object.<string, number>): void} setStatStages - Set stages outright (Belly Drum, Psych Up)
 * @property {function('player'|'enemy', {source?:BattlerView}=): void} cureTeam - Heal Bell / Aromatherapy: cure the whole party
 * @property {function(number): void} scatterCoins - Pay Day: money picked up after the battle
 * @property {function(BattlerView, number, number): number} reducePp
 *   Spite: take PP from the move in a slot; returns the PP actually removed
 * @property {function(BattlerView, number, number): number} restorePp - Give a move slot PP back (capped at max; Leppa Berry)
 * @property {function(BattlerView): void} consumeItem - The held item is used up for good: item null in battle and in the
 *   party, usedItem set (Recycle), `item:consume` event
 * @property {function(): void} doublePrize - Amulet Coin: the trainer's prize money is doubled
 * @property {function(string, object=): boolean} addFieldCondition
 * @property {'wild'|'trainer'} battleType
 * @property {boolean} [canFlee] - Teleport and Roar / Whirlwind can end the battle (default: a wild battle). False
 *   in a boss battle, which then works like a trainer battle for them
 * @property {function(BattlerView): boolean} hasReplacement - Its side has a benched Pokémon able to battle
 * @property {function(BattlerView): (BattlerView|null)} forceSwitch - Roar / Whirlwind: switch in a random
 *   benched Pokémon (rng label `forceSwitch`), print "X was dragged out!", then entry hazards; returns its view
 * @property {function(BattlerView): void} endBattle - Roar / Teleport in a wild battle: this battler leaves and
 *   the battle ends (`run` when it is the player's, `fled` when it is the wild Pokémon)
 * @property {function(BattlerView): boolean} pivot - U-turn, Gen 8 Teleport: queue a plain switch of the user; false with no
 *   replacement
 * @property {function(BattlerView): void} batonPass - Queue the Baton Pass switch (the engine asks for the replacement)
 * @property {function(BattlerView): BattlerView[]} partyMembers - The whole party in order, including the battler (Beat Up)
 * @property {function(BattlerView, BattlerView, object): boolean} rollCrit - Roll a critical hit for this move (Beat Up)
 * @property {function(): number} damageRoll - The Gen 1/2 random factor (217–255, label `damageRoll`)
 * @property {function(BattlerView, number): (null|'pp'|'disabled'|'torment'|'taunt'|'imprison'|'encore')} moveRestriction
 *   Why the battler can't select the move in a slot, or null (Sleep Talk)
 * @property {function(BattlerView, number, {target?:number}=): void} queueMove - Queue an extra move use (unused: called moves use the `call` trigger)
 * @property {function(BattlerView): number[]} partyMoveIds - Move ids of the user's other party members (Assist)
 * @property {function(BattlerView, number, number, {pp:number, maxPp?:number, permanent?:boolean}): void} setMoveSlot
 *   Put a move in a slot: until the battler leaves the field (Mimic), or for good (`permanent`: Sketch)
 * @property {function(BattlerView, BattlerView, {moves:{id:number, pp:number}[]}): void} transform
 *   Transform: copy the target's species, stats (not HP), stages, types, IVs, ability (Gen 3) and
 *   the given moves until the battler leaves the field; sets VOLATILE.TRANSFORMED and clears Disable
 * @property {function(BattlerView, string|null, {silent?:boolean}=): void} setAbility - Role Play / Skill Swap, until the battler leaves the field
 * @property {function(BattlerView, string|null, {permanent?: boolean, knockedOff?: boolean, recycled?: boolean}=): void} setItem -
 *   Thief / Trick (permanent: the party Pokémon keeps it), Knock Off (knockedOff: gone for the
 *   battle), Recycle (recycled: clears usedItem)
 * @property {function(string, object=): void} message   - Emit a message by template key
 */

export {};
