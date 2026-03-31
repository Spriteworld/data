import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SurgingStrikes extends Move {
  constructor() {
    super({
      id: 818,
      name: 'surging strikes',
      type: WATER,
      category: PHYSICAL,
      power: 25,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful take heart. Raises Sp. Atk and Sp. Def, cures status.',
    });
  }
}
