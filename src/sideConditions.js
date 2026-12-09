/** Side conditions (one per side of the field). Names follow PokeRogue's ArenaTagType. */
export const SIDE_CONDITION = Object.freeze({
  REFLECT: 'REFLECT',
  LIGHT_SCREEN: 'LIGHT_SCREEN',
  MIST: 'MIST',
  SAFEGUARD: 'SAFEGUARD',
  SPIKES: 'SPIKES',
  FUTURE_SIGHT: 'FUTURE_SIGHT',  // per-slot delayed attack (Future Sight / Doom Desire)
  WISH: 'WISH',                  // per-slot delayed heal
});
