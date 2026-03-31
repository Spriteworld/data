import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SolarBeam extends Move {
  constructor() {
    super({
      id: 76,
      name: 'solar beam',
      type: GRASS,
      category: SPECIAL,
      power: 120,
      accuracy: 100,
      pp: 10,
      gen: 1,
      multiTurn: {"chargeMessage":"{name} absorbed light!","invulnerable":false},
      description: 'Gathers sunlight on turn 1, then fires a searing beam on turn 2.',
    });
  }
}
