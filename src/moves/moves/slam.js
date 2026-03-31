import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Slam extends Move {
  constructor() {
    super({
      id: 21,
      name: 'slam',
      type: NORMAL,
      category: PHYSICAL,
      power: 80,
      accuracy: 75,
      pp: 20,
      gen: 1,
      description: 'Slams the foe with a long tail or vine.',
    });
  }
}
