import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class QuickAttack extends Move {
  constructor() {
    super({
      id: 98,
      name: 'quick attack',
      type: NORMAL,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 30,
      gen: 1,
      priority: 1,
      description: 'Sprints at top speed to strike before the foe can move. Priority +1.',
    });
  }
}
