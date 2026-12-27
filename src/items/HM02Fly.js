import BaseItem from './BaseItem.js';

export default class HM02Fly extends BaseItem {
  constructor() {
    super({
      id: 'hm02_fly',
      name: 'Fly (HM02)',
      category: 'hm',
      aliases: ['HM02 Fly', 'HM02Fly'],
      description: 'Teaches a Pokémon the move Fly. Usable outside of battle.',
      // Once the player may fly (the HM's badge), outdoors: the map of places to land opens.
      onUse: (field) => {
        if (!field.canUseHm('fly') || !field.canFly) return false;
        field.fly();
        return true;
      },
    });
  }
}
