import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Switcheroo extends Move {
  constructor() {
    super({
      id: 415,
      name: 'switcheroo',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'A powerful Dark-type attack that lowers the foe\'s Sp. Atk.',
    });
    this.implemented = false;
  }
}
