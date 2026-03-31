import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SkyDrop extends Move {
  constructor() {
    super({
      id: 507,
      name: 'sky drop',
      type: FLYING,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful dragon ascent.',
    });
  }
}
