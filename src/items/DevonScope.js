import BaseItem from './BaseItem.js';

export default class DevonScope extends BaseItem {
  constructor() {
    super({
      name: 'Devon Scope',
      category: 'key',
      description: 'A scope that makes invisible Pokémon visible.',
    });
  }
}
