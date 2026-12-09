import MoveAttr from './MoveAttr.js';

/** Haze: resets every active battler's stat stages (ctx message `haze`). */
export default class HazeAttr extends MoveAttr {
  static key = 'HazeAttr';

  constructor(opts = {}) {
    super({ selfTarget: true, ...opts });
  }

  apply(p) {
    const { ctx, user } = p;
    for (const b of [user, ...ctx.allies(user), ...ctx.opponents(user)]) ctx.resetStatStages(b);
    ctx.message('haze', {});
    return true;
  }
}
