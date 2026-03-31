import Move from '../Move.js';
import { mirrorCoat } from '../overrides/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MirrorCoat extends Move {
  constructor() {
    super({
      id: 243,
      name: 'mirror coat',
      type: PSYCHIC,
      category: SPECIAL,
      accuracy: 100,
      pp: 20,
      gen: 2,
      priority: -5,
      description: 'Returns special-attack damage with twice the power.',
    });
    this.onAttack = mirrorCoat();
  }
}
