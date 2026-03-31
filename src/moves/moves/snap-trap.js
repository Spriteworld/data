import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SnapTrap extends Move {
  constructor() {
    super({
      id: 779,
      name: 'snap trap',
      type: GRASS,
      category: PHYSICAL,
      power: 35,
      accuracy: 100,
      pp: 15,
      gen: 8,
      description: 'Attacks with a powerful coaching. Raises ally Attack and Defense.',
    });
  }
}
