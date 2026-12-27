import BaseItem from './BaseItem.js';

export default class SkyChart extends BaseItem {
  constructor() {
    super({
      name: 'Sky Chart',
      category: 'key',
      description: 'A chart of the winds. With it, Fly can land on any route you have been to.',
      // Having it is enough: Fly's map offers the routes while it's in the bag. Using it says so.
      onUse: (field) => (field.flyToRoutesOn
        ? 'The SKY CHART shows safe landings.\nFLY can take you to any route\nyou have been to.'
        : false),
    });
  }
}
