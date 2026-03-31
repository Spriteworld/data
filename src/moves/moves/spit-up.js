import Move from '../Move.js';
import { spitUp } from '../overrides/index.js';
import { spitUpEffect } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SpitUp extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 255,
      name: 'spit up',
      type: NORMAL,
      category: category,
      accuracy: 100,
      pp: 10,
      gen: 3,
      description: 'Expels power stored by Stockpile. The more stored, the greater the power.',
    });
    this.onAttack = spitUp().bind(this);
    this.onEffect = spitUpEffect();
  }
}
