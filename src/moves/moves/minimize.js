import Move from '../Move.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Minimize extends Move {
  constructor({ pp = 10 } = {}) {
    super({
      id: 107,
      name: 'minimize',
      type: NORMAL,
      category: STATUS,
      pp: pp,
      gen: 1,
      description: 'Shrinks the user\'s body to sharply boost evasiveness.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: 'EVASION', delta: 2 }]);
  }
}
