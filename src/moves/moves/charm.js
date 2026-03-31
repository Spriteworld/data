import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Charm extends Move {
  constructor({ type = FAIRY } = {}) {
    super({
      id: 204,
      name: 'charm',
      type: type,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 2,
      description: 'Gazes at the foe with an adorable look to sharply lower its Attack.',
    });
  }
}
