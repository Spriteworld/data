import BaseItem from './BaseItem.js';

export default class DexNav extends BaseItem {
  constructor() {
    super({
      name: 'DexNav',
      category: 'key',
      description: 'A device that lists the wild Pokémon living in the area on the pause screen.',
      // Having it is enough: the game shows the list while it's in the bag. Using it says where to look.
      onUse: (field) => (field.routeTrackerOn
        ? 'The DEXNAV is on. Open the MENU to\nsee which wild POKéMON live nearby.'
        : false),
    });
  }
}
