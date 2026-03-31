import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Bulldoze extends Move {
  constructor() {
    super({
      id: 523,
      name: 'bulldoze',
      type: GROUND,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful incinerate. Destroys the foe\'s berry.',
    });
  }
}
