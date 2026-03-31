import Move from '../Move.js';
import { trapNoEscape } from '../effects/index.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SpiderWeb extends Move {
  constructor() {
    super({
      id: 169,
      name: 'spider web',
      type: BUG,
      category: STATUS,
      pp: 10,
      gen: 2,
      description: 'Traps the foe in a web, preventing it from switching or fleeing.',
    });
    this.onEffect = trapNoEscape('Spider Web');
  }
}
