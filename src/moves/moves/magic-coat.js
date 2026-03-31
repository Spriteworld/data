import Move from '../Move.js';
import { magicCoat } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MagicCoat extends Move {
  constructor() {
    super({
      id: 277,
      name: 'magic coat',
      type: PSYCHIC,
      category: STATUS,
      pp: 15,
      gen: 3,
      priority: 3,
      description: 'Reflects status-changing moves back at the foe that used them.',
    });
    this.onEffect = magicCoat();
  }
}
