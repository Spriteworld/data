import Move from '../Move.js';
import { scaledPower } from '../overrides/index.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Eruption extends Move {
  constructor() {
    super({
      id: 284,
      name: 'eruption',
      type: FIRE,
      category: SPECIAL,
      power: 150,
      accuracy: 100,
      pp: 5,
      gen: 3,
      description: 'Attacks with a blazing volcanic blast. The higher the user\'s HP, the greater the power.',
    });
    this.onAttack = scaledPower(150).bind(this);
  }
}
