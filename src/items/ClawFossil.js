import BaseItem from './BaseItem.js';

export default class ClawFossil extends BaseItem {
  constructor() {
    super({
      name: 'Claw Fossil',
      category: 'key',
      description: 'A fossil of a prehistoric Pokémon that lived on land.',
    });
  }
}
