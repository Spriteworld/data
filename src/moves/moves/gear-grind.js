import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class GearGrind extends Move {
  constructor() {
    super({
      id: 544,
      name: 'gear grind',
      type: STEEL,
      category: PHYSICAL,
      power: 50,
      accuracy: 85,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful flame charge. Raises the user\'s Speed.',
    });
  }
}
