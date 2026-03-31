import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class GlacialLance extends Move {
  constructor() {
    super({
      id: 824,
      name: 'glacial lance',
      type: ICE,
      category: PHYSICAL,
      power: 130,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful order up. Boosts a stat based on the commander.',
    });
  }
}
