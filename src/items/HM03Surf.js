import BaseItem from './BaseItem.js';

export default class HM03Surf extends BaseItem {
  constructor() {
    super({
      id: 'hm03_surf',
      name: 'Surf (HM03)',
      category: 'key',
      aliases: ['HM03 Surf', 'HM03Surf'],
      description: 'Teaches a Pokémon the move Surf. Usable outside of battle.',
      // Once the player may surf (the has_surf flag): onto the water ahead, if the mount can go there (no rock,
      // wall, building or someone on it). Not while surfing: the player gets off by moving onto the shore, and
      // stopping on the water would leave them standing on it. From the bike is fine: the bike is put away.
      onUse: (field) => {
        if (!field.hasFlag('has_surf') || field.onSurf || !field.canSurfAhead) return false;
        field.surf();
        return true;
      },
    });
  }
}
