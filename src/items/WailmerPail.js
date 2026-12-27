import BaseItem from './BaseItem.js';

export default class WailmerPail extends BaseItem {
  constructor() {
    super({
      name: 'Wailmer Pail',
      category: 'key',
      description: 'A tool used for watering berries and plants.',
      onUse: field => field.waterBerries(),
    });
  }
}
