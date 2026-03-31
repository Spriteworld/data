import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class AerialAce extends Move {
  constructor() {
    super({
      id: 332,
      name: 'aerial ace',
      type: FLYING,
      category: PHYSICAL,
      power: 60,
      pp: 20,
      gen: 3,
      description: 'Flies up quickly to deliver a sharp slash. Cannot be evaded.',
    });
  }
}
