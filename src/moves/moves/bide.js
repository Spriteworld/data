import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';
import { bideSetup } from '../effects/index.js';

export default class Bide extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 117,
      name: 'bide',
      type: NORMAL,
      category: PHYSICAL,
      pp: 10,
      gen: 1,
      priority: -1,
      description: 'Endures attacks for 2–3 turns, then strikes back with double the damage received.',
    });
    this.onEffect = bideSetup();
  }
}
