import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Psychic extends Move {
  constructor() {
    super({
      id: 94,
      name: 'psychic',
      type: PSYCHIC,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 1,
      description: 'A powerful psychic blast. May lower the foe\'s Sp. Def.',
    });
    this.onEffect = secondaryStageChange(10, [{ target: 'foe', stat: STATS.SPECIAL_DEFENSE, delta: -1 }]);
  }
}
