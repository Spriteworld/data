import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HealBlock extends Move {
  constructor() {
    super({
      id: 377,
      name: 'heal block',
      type: PSYCHIC,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Covers the foe in pollen that raises its Attack but causes confusion.',
    });
  }
}
