import Move from '../Move.js';
import { smellingSaltsEffect } from '../effects/index.js';
import { smellingSalts } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SmellingSalts extends Move {
  constructor({ power = 70 } = {}) {
    super({
      id: 265,
      name: 'smelling salts',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 3,
      description: 'Inflicts double damage on a paralyzed foe, then cures its paralysis.',
    });
    this.onAttack = smellingSalts().bind(this);
    this.onEffect = smellingSaltsEffect();
  }
}
