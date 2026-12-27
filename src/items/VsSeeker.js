import BaseItem from './BaseItem.js';

export default class VsSeeker extends BaseItem {
  constructor() {
    super({
      name: 'VS Seeker',
      category: 'key',
      description: 'A rechargeable device that finds Trainers who want to battle.',
      // Outdoors only: no trainer in a building or cave takes a rematch.
      onUse: (field) => {
        if (field.inside) return false;
        field.seekRematches();
        return true;
      },
    });
  }
}
