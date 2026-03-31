import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class NightSlash extends Move {
  constructor() {
    super({
      id: 400,
      name: 'night slash',
      type: DARK,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Attacks with a powerful Grass-type energy wave.',
    });
  }
}
