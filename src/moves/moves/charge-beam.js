import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { secondaryStageChange } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ChargeBeam extends Move {
  constructor() {
    super({
      id: 451,
      name: 'charge beam',
      type: ELECTRIC,
      category: SPECIAL,
      power: 50,
      accuracy: 90,
      pp: 10,
      gen: 4,
      description: 'Attacks with sharp, poisonous fangs. May badly poison.',
    });
    this.onEffect = secondaryStageChange(70, [{ target: 'self', stat: STATS.SPECIAL_ATTACK, delta: 1 }]);
  }
}
