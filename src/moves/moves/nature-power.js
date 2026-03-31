import Move from '../Move.js';
import { naturePower } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class NaturePower extends Move {
  constructor() {
    super({
      id: 267,
      name: 'nature power',
      type: NORMAL,
      category: SPECIAL,
      pp: 20,
      gen: 3,
      description: 'Uses a move that changes based on the terrain.',
    });
    this.onAttack = naturePower();
  }
}
