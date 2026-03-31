/**
 * Two-turn charge moves.
 *
 * chargeMessage  — logged on the charge (wind-up) turn; {name} is replaced with the
 *                  attacker's display name.
 * invulnerable   — if true, the attacker cannot be hit by most moves on the charge turn
 *                  (Fly, Dig, Bounce, Dive).
 *
 * Keys are lowercase move names matching the data-layer.
 *
 * @type {Object.<string, { chargeMessage: string, invulnerable: boolean }>}
 */
export const MULTI_TURN_MOVES = {
  'fly':        { chargeMessage: '{name} flew up high!',            invulnerable: true  },
  'dig':        { chargeMessage: '{name} dug a hole!',              invulnerable: true  },
  'bounce':     { chargeMessage: '{name} sprang up!',               invulnerable: true  },
  'dive':       { chargeMessage: '{name} dove underwater!',         invulnerable: true  },
  'sky attack': { chargeMessage: '{name} is glowing!',              invulnerable: false },
  'razor wind': { chargeMessage: '{name} whipped up a whirlwind!',  invulnerable: false },
  'skull bash': { chargeMessage: '{name} tucked in its head!',      invulnerable: false },
  'solar beam': { chargeMessage: '{name} absorbed light!',          invulnerable: false },
};
