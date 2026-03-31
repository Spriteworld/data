import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BlastBurn extends Move {
  constructor() {
    super({
      id: 307,
      name: 'blast burn',
      type: FIRE,
      category: SPECIAL,
      power: 150,
      accuracy: 90,
      pp: 5,
      gen: 3,
      description: 'Attacks with a terrific blast of fire. The user must rest on the next turn.',
    });
  }
}
