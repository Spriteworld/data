import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BouncyBubble extends Move {
  constructor() {
    super({
      id: 733,
      name: 'bouncy bubble',
      type: WATER,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
