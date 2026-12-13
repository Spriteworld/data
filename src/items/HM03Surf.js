import BaseItem from './BaseItem.js';

export default class HM03Surf extends BaseItem {
  constructor() {
    super({
      id: 'hm03_surf',
      name: 'Surf (HM03)',
      category: 'key',
      aliases: ['HM03 Surf', 'HM03Surf'],
      description: 'Teaches a Pokémon the move Surf. Usable outside of battle.',
      // Once the player may surf (the has_surf flag): get off the water, or onto the water ahead.
      onUse: (field) => {
        if (!field.hasFlag('has_surf')) return false;
        if (field.onSurf) {
          field.setSurf(false);
          return true;
        }
        if (!field.facingWater) return false;
        field.setSurf(true);
        return true;
      },
    });
  }
}
