import Move from '../Move.js';
import { triAttack } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class TriAttack extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 161,
      name: 'tri attack',
      type: NORMAL,
      category: category,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 1,
      description: 'Fires three types of beams simultaneously. May burn, freeze, or paralyze.',
    });
    this.onEffect = triAttack();
  }
}
