import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BodyPress extends Move {
  constructor() {
    super({
      id: 776,
      name: 'body press',
      type: FIGHTING,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful lash out. Doubles power if stats were lowered.',
    });
  }
}
