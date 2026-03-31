import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SwordsDance extends Move {
  constructor({ pp = 20 } = {}) {
    super({
      id: 14,
      name: 'swords dance',
      type: NORMAL,
      category: STATUS,
      pp: pp,
      gen: 1,
      description: 'A dance that sharply raises the user\'s Attack stat.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.ATTACK, delta: 2 }]);
  }
}
