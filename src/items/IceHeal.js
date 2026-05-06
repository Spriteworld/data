import BaseItem from './BaseItem.js';

export default class IceHeal extends BaseItem {
  constructor() {
    super({
      name: 'Ice Heal',
      category: 'medicine',
      price: 250,
      description: 'Cures a frozen Pokémon.',
      onUse: (target, action) => {
        if (target.status !== 'freeze') {
          return { message: `It won't have any effect.` };
        }
        target.status = null;
        return {
          player:  action.player.getName(),
          message: `${target.getName()} was thawed out!`,
        };
      },
    });
  }
}
