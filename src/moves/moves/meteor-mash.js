import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MeteorMash extends Move {
  constructor({ power = 90, accuracy = 90 } = {}) {
    super({
      id: 309,
      name: 'meteor mash',
      type: STEEL,
      category: PHYSICAL,
      power: power,
      accuracy: accuracy,
      pp: 10,
      gen: 3,
      description: 'Punches with a meteor-like force. May raise the user\'s Attack.',
    });
  }
}
