/** Side conditions (one per side of the field). Names follow PokeRogue's ArenaTagType. */
export const SIDE_CONDITION = Object.freeze({
  REFLECT: 'REFLECT',
  LIGHT_SCREEN: 'LIGHT_SCREEN',
  MIST: 'MIST',
  SAFEGUARD: 'SAFEGUARD',
  SPIKES: 'SPIKES',
  FUTURE_SIGHT: 'FUTURE_SIGHT',  // per-slot delayed attack (Future Sight / Doom Desire)
  // ─── Gen 4+ moves ─────────────────────────────────────────────────────────
  TAILWIND: 'TAILWIND',
  LUCKY_CHANT: 'LUCKY_CHANT',
  AURORA_VEIL: 'AURORA_VEIL',
  STEALTH_ROCK: 'STEALTH_ROCK',
  TOXIC_SPIKES: 'TOXIC_SPIKES',  // { layers }
  STICKY_WEB: 'STICKY_WEB',
  WIDE_GUARD: 'WIDE_GUARD',      // these four last until the turn ends
  QUICK_GUARD: 'QUICK_GUARD',
  CRAFTY_SHIELD: 'CRAFTY_SHIELD',
  MAT_BLOCK: 'MAT_BLOCK',
  RAINBOW: 'RAINBOW',            // Water + Fire Pledge: effect chances doubled
  SEA_OF_FIRE: 'SEA_OF_FIRE',    // Fire + Grass Pledge: 1/8 HP a turn
  SWAMP: 'SWAMP',                // Grass + Water Pledge: Speed quartered
  HEALING_WISH: 'HEALING_WISH',  // per-slot: heals the battler that comes in ({ pp } = Lunar Dance)
  WISH: 'WISH',                  // per-slot delayed heal
});
