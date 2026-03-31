import Move from '../Move.js';
import { trapNoEscape } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Block extends Move {
  constructor() {
    super({
      id: 335,
      name: 'block',
      type: NORMAL,
      category: STATUS,
      pp: 5,
      gen: 3,
      description: 'Moves to block the foe\'s path, preventing it from fleeing or switching.',
    });
    this.onEffect = trapNoEscape('Block');
  }
}
