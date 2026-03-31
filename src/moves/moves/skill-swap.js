import Move from '../Move.js';
import { skillSwapEffect } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SkillSwap extends Move {
  constructor() {
    super({
      id: 285,
      name: 'skill swap',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 3,
      description: 'Swaps the Abilities of the user and the foe.',
    });
    this.onEffect = skillSwapEffect();
  }
}
