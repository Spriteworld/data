import BaseItem from './BaseItem.js';

export default class MaxEther extends BaseItem {
  constructor() {
    super({
      name: 'Max Ether',
      category: 'medicine',
      battleUsage: 'medicine',
      price: 2000,
      description: 'Fully restores the PP of one move.',
      onUse: (target, action) => {
        const moves = target.getMoves ? target.getMoves() : [];
        const depleted = moves.filter(m => m.pp.current < m.pp.max);
        if (depleted.length === 0) {
          return { message: `${target.getName()}'s moves are already at full PP.` };
        }
        const move = depleted.reduce((lowest, m) =>
          m.pp.current < lowest.pp.current ? m : lowest
        );
        const restored = move.pp.max - move.pp.current;
        move.pp.current = move.pp.max;
        return {
          player:     action.player.getName(),
          restoredPp: restored,
          message:    `${move.name}'s PP was fully restored!`,
        };
      },
    });
  }
}
