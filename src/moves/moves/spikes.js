import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';
import { spikes as spikesEffect } from '../effects/index.js';

export default class Spikes extends Move {
  constructor() {
    super({
      id: 191,
      name: 'spikes',
      type: GROUND,
      category: STATUS,
      pp: 20,
      gen: 2,
      description: 'Scatters spikes around the foe\'s side of the field that damage Pokémon switching in.',
    });
    this.onEffect = spikesEffect();
  }
}
