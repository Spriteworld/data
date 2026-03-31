import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Astonish extends Move {
  constructor() {
    super({
      id: 310,
      name: 'astonish',
      type: GHOST,
      category: PHYSICAL,
      power: 30,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Startles the foe with a ghost-like cry. May cause flinching.',
    });
    this.onEffect = flinch(30);
  }
}
