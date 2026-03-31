import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class PsychoBoost extends Move {
  constructor() {
    super({
      id: 354,
      name: 'psycho boost',
      type: PSYCHIC,
      category: SPECIAL,
      power: 140,
      accuracy: 90,
      pp: 5,
      gen: 3,
      description: 'Attacks with an enormous burst of psychic power. Sharply lowers Sp. Atk.',
    });
  }
}
