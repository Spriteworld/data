import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DualWingbeat extends Move {
  constructor() {
    super({
      id: 814,
      name: 'dual wingbeat',
      type: FLYING,
      category: PHYSICAL,
      power: 40,
      accuracy: 90,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful bleakwind storm. May paralyze.',
    });
  }
}
