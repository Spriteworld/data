import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';
import { futureAttackSetup } from '../overrides/index.js';
import { futureSightMessage } from '../effects/index.js';

export default class FutureSight extends Move {
  constructor({ pp = 10, power = 120, accuracy = 100 } = {}) {
    super({
      id: 248,
      name: 'future sight',
      type: PSYCHIC,
      category: SPECIAL,
      power: power,
      accuracy: accuracy,
      pp: pp,
      gen: 2,
      description: 'Attacks the foe with a burst of psychic energy 2 turns after it is used.',
    });
    this.onAttack = futureAttackSetup();
    this.onEffect = futureSightMessage();
  }
}
