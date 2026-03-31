import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { stageChange } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class FakeTears extends Move {
  constructor() {
    super({
      id: 313,
      name: 'fake tears',
      type: DARK,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'Feigns crying to sharply lower the foe\'s Sp. Def.',
    });
    this.onEffect = stageChange([{ target: 'foe', stat: STATS.SPECIAL_DEFENSE, delta: -2 }]);
  }
}
