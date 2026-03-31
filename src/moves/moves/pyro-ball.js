import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PyroBall extends Move {
  constructor() {
    super({
      id: 780,
      name: 'pyro ball',
      type: FIRE,
      category: PHYSICAL,
      power: 120,
      accuracy: 90,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful flip turn. User switches out after hitting.',
    });
  }
}
