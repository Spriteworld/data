import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { toxicSpikes as toxicSpikesEffect } from '../effects/index.js';

export default class ToxicSpikes extends Move {
  constructor() {
    super({
      id: 390,
      name: 'toxic spikes',
      type: POISON,
      category: STATUS,
      pp: 20,
      gen: 4,
      description: 'Attacks surrounding Pokémon with a blast of fire. May lower Sp. Atk.',
    });
    this.onEffect = toxicSpikesEffect();
  }
}
