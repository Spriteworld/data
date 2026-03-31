import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ShadowClaw extends Move {
  constructor() {
    super({
      id: 421,
      name: 'shadow claw',
      type: GHOST,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Attacks with compressed air. Power doubles if the user has used Defense Curl.',
    });
  }
}
