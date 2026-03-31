import Move from '../Move.js';
import { memento } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Memento extends Move {
  constructor() {
    super({
      id: 262,
      name: 'memento',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 3,
      description: 'Sharply lowers the foe\'s Attack and Sp. Atk. The user faints.',
    });
    this.onEffect = memento();
  }
}
