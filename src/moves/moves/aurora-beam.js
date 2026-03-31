import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AuroraBeam extends Move {
  constructor() {
    super({
      id: 62,
      name: 'aurora beam',
      type: ICE,
      category: SPECIAL,
      power: 65,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Fires a rainbow-colored beam. May lower the foe\'s Attack.',
    });
    this.onEffect = secondaryStageChange(10, [{ target: 'foe', stat: STATS.ATTACK, delta: -1 }]);
  }
}
