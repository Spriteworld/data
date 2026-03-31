import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AstralBarrage extends Move {
  constructor() {
    super({
      id: 825,
      name: 'astral barrage',
      type: GHOST,
      category: SPECIAL,
      power: 120,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful jet punch. Priority +1.',
    });
  }
}
