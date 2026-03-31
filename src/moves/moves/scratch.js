import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Scratch extends Move {
  constructor() {
    super({
      id: 10,
      name: 'scratch',
      type: NORMAL,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 35,
      gen: 1,
      description: 'Hard, pointed claws rake the foe to inflict damage.',
    });
  }
}
