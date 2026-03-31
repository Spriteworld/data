import Move from '../Move.js';
import { levelDamage } from '../overrides/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SeismicToss extends Move {
  constructor() {
    super({
      id: 69,
      name: 'seismic toss',
      type: FIGHTING,
      category: PHYSICAL,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Hurls the foe using gravity. Damage equals the user\'s level.',
    });
    this.onAttack = levelDamage();
  }
}
