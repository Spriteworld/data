import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DragonDarts extends Move {
  constructor() {
    super({
      id: 751,
      name: 'dragon darts',
      type: DRAGON,
      category: PHYSICAL,
      power: 50,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful aura wheel. Changes type based on form.',
    });
  }
}
