import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FrenzyPlant extends Move {
  constructor() {
    super({
      id: 338,
      name: 'frenzy plant',
      type: GRASS,
      category: SPECIAL,
      power: 150,
      accuracy: 90,
      pp: 5,
      gen: 3,
      description: 'Attacks with powerful vines. The user must rest on the next turn.',
    });
  }
}
