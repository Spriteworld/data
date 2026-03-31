import Move from '../Move.js';
import { drain } from '../effects/index.js';
import { dreamEater } from '../overrides/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DreamEater extends Move {
  constructor() {
    super({
      id: 138,
      name: 'dream eater',
      type: PSYCHIC,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Eats the dreams of a sleeping foe. Restores half the damage dealt as HP.',
    });
    this.onEffect = drain(0.5);
    this.onAttack = dreamEater();
  }
}
