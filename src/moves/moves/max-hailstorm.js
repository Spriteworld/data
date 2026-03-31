import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';

export default class MaxHailstorm extends Move {
  constructor() {
    super({
      id: 763,
      name: 'max hailstorm',
      type: ICE,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful eternabeam. User must rest next turn.',
    });
  }
}
