import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Amnesia extends Move {
  constructor() {
    super({
      id: 133,
      name: 'amnesia',
      type: PSYCHIC,
      category: STATUS,
      pp: 20,
      gen: 1,
      description: 'Clears its mind to sharply raise the user\'s Sp. Def.',
    });
    this.onEffect = stageChange([{ target: 'self', stat: STATS.SPECIAL_DEFENSE, delta: 2 }]);
  }
}
