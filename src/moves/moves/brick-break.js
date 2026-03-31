import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BrickBreak extends Move {
  constructor() {
    super({
      id: 280,
      name: 'brick break',
      type: FIGHTING,
      category: PHYSICAL,
      power: 75,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Breaks barriers such as Reflect and Light Screen before striking.',
    });
  }
}
