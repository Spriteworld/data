import Move from '../Move.js';
import { hiddenPower } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class HiddenPower extends Move {
  constructor({ power = 60, category = SPECIAL } = {}) {
    super({
      id: 237,
      name: 'hidden power',
      type: NORMAL,
      category: category,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 2,
      description: 'A move whose type and power depend on the user\'s individual values.',
    });
    this.onAttack = hiddenPower();
  }
}
