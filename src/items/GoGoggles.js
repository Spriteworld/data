import BaseItem from './BaseItem.js';

export default class GoGoggles extends BaseItem {
  constructor() {
    super({
      name: 'Go-Goggles',
      category: 'key',
      description: 'Goggles that protect the eyes from sandstorms in the desert.',
    });
  }
}
