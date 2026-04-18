import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PayDay extends Move {
  constructor() {
    super({
      id: 6,
      name: 'pay day',
      type: NORMAL,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Coins are hurled at the foe. Money is earned after battle.',
      onEffect: () => ({ payDay: true }),
    });
  }
}
