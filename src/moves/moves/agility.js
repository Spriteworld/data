import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Agility extends Move {
  constructor() {
    super({
      id: 97,
      name: 'agility',
      type: PSYCHIC,
      category: STATUS,
      pp: 30,
      gen: 1,
      description: 'Lightens the user\'s body to sharply boost Speed.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.SPEED, delta: 2 }]);
  }
}
