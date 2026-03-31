import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Strength extends Move {
  constructor() {
    super({
      id: 70,
      name: 'strength',
      type: NORMAL,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Lifts and hurls the foe with overwhelming strength.',
    });
  }
}
