import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MindBlown extends Move {
  constructor() {
    super({
      id: 720,
      name: 'mind blown',
      type: FIRE,
      category: SPECIAL,
      power: 150,
      accuracy: 100,
      pp: 5,
      gen: 7,
    });
  }
}
