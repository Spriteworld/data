import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';
import { futureAttackSetup } from '../overrides/index.js';
import { doomDesireMessage } from '../effects/index.js';

export default class DoomDesire extends Move {
  constructor({ category = SPECIAL, power = 140, accuracy = 100 } = {}) {
    super({
      id: 353,
      name: 'doom desire',
      type: STEEL,
      category: category,
      power: power,
      accuracy: accuracy,
      pp: 5,
      gen: 3,
      description: 'Sets the foe up to be hit by a doom beam of light 2 turns later.',
    });
    this.onAttack = futureAttackSetup();
    this.onEffect = doomDesireMessage();
  }
}
