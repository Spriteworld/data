import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class CrossPoison extends Move {
  constructor() {
    super({
      id: 440,
      name: 'cross poison',
      type: POISON,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'A gentle, soothing aura that heals the user\'s status condition.',
    });
  }
}
