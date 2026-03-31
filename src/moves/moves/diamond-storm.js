import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DiamondStorm extends Move {
  constructor() {
    super({
      id: 591,
      name: 'diamond storm',
      type: ROCK,
      category: PHYSICAL,
      power: 100,
      accuracy: 95,
      pp: 5,
      gen: 6,
      description: 'Attacks with a powerful aromatic mist. Raises ally Sp. Def.',
    });
  }
}
