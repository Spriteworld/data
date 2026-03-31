import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Accelerock extends Move {
  constructor() {
    super({
      id: 709,
      name: 'accelerock',
      type: ROCK,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 20,
      gen: 7,
    });
  }
}
