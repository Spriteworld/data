import BaseItem from './BaseItem.js';

export default class CoinCase extends BaseItem {
  constructor() {
    super({
      name: 'Coin Case',
      category: 'key',
      description: 'A case for holding coins obtained at the Game Corner.',
      onUse: field => `Your COINS:\n${field.coins.toLocaleString('en-US')}`,
    });
  }
}
