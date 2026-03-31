import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class CrushClaw extends Move {
  constructor() {
    super({
      id: 306,
      name: 'crush claw',
      type: NORMAL,
      category: PHYSICAL,
      power: 75,
      accuracy: 95,
      pp: 10,
      gen: 3,
      description: 'Tears at the foe with sharp claws. May lower the foe\'s Defense.',
    });
    this.onEffect = secondaryStageChange(50, [{ target: 'foe', stat: STATS.DEFENSE, delta: -1 }]);
  }
}
