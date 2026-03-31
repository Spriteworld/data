import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FlameCharge extends Move {
  constructor() {
    super({
      id: 488,
      name: 'flame charge',
      type: FIRE,
      category: PHYSICAL,
      power: 50,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful volt switch. User switches out after hitting.',
    });
  }
}
