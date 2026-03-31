import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BulletPunch extends Move {
  constructor() {
    super({
      id: 418,
      name: 'bullet punch',
      type: STEEL,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 4,
      description: 'Attacks with a powerful Electric-type punch. May paralyze the foe.',
    });
  }
}
