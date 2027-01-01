// Medicine — HP
import Potion       from './Potion.js';
import SuperPotion  from './SuperPotion.js';
import HyperPotion  from './HyperPotion.js';
import MaxPotion    from './MaxPotion.js';
import FullRestore  from './FullRestore.js';
import Revive       from './Revive.js';
import MaxRevive    from './MaxRevive.js';
import FreshWater   from './FreshWater.js';
import SodaPop      from './SodaPop.js';
import Lemonade     from './Lemonade.js';
import MoomooMilk   from './MoomooMilk.js';

// Medicine — PP
import Ether        from './Ether.js';
import MaxEther     from './MaxEther.js';
import Elixir       from './Elixir.js';
import MaxElixir    from './MaxElixir.js';

// Medicine — status
import Antidote     from './Antidote.js';
import ParlyzHeal   from './ParlyzHeal.js';
import BurnHeal     from './BurnHeal.js';
import IceHeal      from './IceHeal.js';
import Awakening    from './Awakening.js';
import FullHeal     from './FullHeal.js';

// Vitamins
import RareCandy    from './RareCandy.js';
import HPUp         from './HPUp.js';
import Protein      from './Protein.js';
import Iron         from './Iron.js';
import Calcium      from './Calcium.js';
import Zinc         from './Zinc.js';
import Carbos       from './Carbos.js';
import PPUp         from './PPUp.js';
import PPMax        from './PPMax.js';

// Balls
import Pokeball     from './Pokeball.js';
import GreatBall    from './GreatBall.js';
import UltraBall    from './UltraBall.js';
import MasterBall   from './MasterBall.js';
import NetBall      from './NetBall.js';
import DiveBall     from './DiveBall.js';
import NestBall     from './NestBall.js';
import RepeatBall   from './RepeatBall.js';
import TimerBall    from './TimerBall.js';
import LuxuryBall   from './LuxuryBall.js';
import PremierBall  from './PremierBall.js';

// Battle items
import XAttack      from './XAttack.js';
import XDefend      from './XDefend.js';
import XSpeed       from './XSpeed.js';
import XSpecial     from './XSpecial.js';
import XAccuracy    from './XAccuracy.js';
import GuardSpec    from './GuardSpec.js';
import DireHit      from './DireHit.js';
import PokeDoll     from './PokeDoll.js';
import FluffyTail   from './FluffyTail.js';

// Field items
import EscapeRope   from './EscapeRope.js';
import Repel        from './Repel.js';
import SuperRepel   from './SuperRepel.js';
import MaxRepel     from './MaxRepel.js';

// Evolution stones
import FireStone    from './FireStone.js';
import WaterStone   from './WaterStone.js';
import ThunderStone from './ThunderStone.js';
import LeafStone    from './LeafStone.js';
import MoonStone    from './MoonStone.js';
import SunStone     from './SunStone.js';
import LinkCable    from './LinkCable.js';

// Region specialties
import BerryJuice   from './BerryJuice.js';
import RageCandyBar from './RageCandyBar.js';
import SacredAsh    from './SacredAsh.js';
import LavaCookie   from './LavaCookie.js';

// Key items — cross-region (story items live in character/worlds/<world>/items/)
import Bicycle      from './Bicycle.js';
import MachBike     from './MachBike.js';
import AcroBike     from './AcroBike.js';
import TownMap      from './TownMap.js';
import TmCase       from './TmCase.js';
import BerryPouch   from './BerryPouch.js';
import FameChecker  from './FameChecker.js';
import TeachyTv     from './TeachyTv.js';
import VsSeeker     from './VsSeeker.js';
import WailmerPail  from './WailmerPail.js';
import DexNav       from './DexNav.js';
import SkyChart     from './SkyChart.js';
import JumpBoots    from './JumpBoots.js';
import OldRod       from './OldRod.js';
import GoodRod      from './GoodRod.js';
import SuperRod     from './SuperRod.js';
import Itemfinder   from './Itemfinder.js';
import CoinCase     from './CoinCase.js';
import PokeFlute    from './PokeFlute.js';
import HelixFossil  from './HelixFossil.js';
import DomeFossil   from './DomeFossil.js';
import OldAmber     from './OldAmber.js';
import HM01Cut      from './HM01Cut.js';
import HM02Fly      from './HM02Fly.js';
import HM03Surf     from './HM03Surf.js';
import HM04Strength from './HM04Strength.js';
import HM05Flash    from './HM05Flash.js';
import HM06RockSmash from './HM06RockSmash.js';
import HM07Waterfall from './HM07Waterfall.js';
import HM08Dive from './HM08Dive.js';

export { default as BaseItem } from './BaseItem.js';
export { default as BallItem } from './BallItem.js';
export { itemIdFromName } from './BaseItem.js';
export { ITEM_IDS } from './itemIds.js';
export { ITEM_CATALOG_GEN3, catalogItem, catalogItems } from './catalog/index.js';

export default {
  // Medicine — HP
  Potion,
  SuperPotion,
  HyperPotion,
  MaxPotion,
  FullRestore,
  Revive,
  MaxRevive,
  FreshWater,
  SodaPop,
  Lemonade,
  MoomooMilk,

  // Medicine — PP
  Ether,
  MaxEther,
  Elixir,
  MaxElixir,

  // Medicine — status
  Antidote,
  ParlyzHeal,
  BurnHeal,
  IceHeal,
  Awakening,
  FullHeal,

  // Vitamins
  RareCandy,
  HPUp,
  Protein,
  Iron,
  Calcium,
  Zinc,
  Carbos,
  PPUp,
  PPMax,

  // Balls
  Pokeball,
  GreatBall,
  UltraBall,
  MasterBall,
  NetBall,
  DiveBall,
  NestBall,
  RepeatBall,
  TimerBall,
  LuxuryBall,
  PremierBall,

  // Battle items
  XAttack,
  XDefend,
  XSpeed,
  XSpecial,
  XAccuracy,
  GuardSpec,
  DireHit,
  PokeDoll,
  FluffyTail,

  // Field
  EscapeRope,
  Repel,
  SuperRepel,
  MaxRepel,

  // Evolution stones
  FireStone,
  WaterStone,
  ThunderStone,
  LeafStone,
  MoonStone,
  SunStone,
  LinkCable,

  // Region specialties
  BerryJuice,
  RageCandyBar,
  SacredAsh,
  LavaCookie,

  // Key items — cross-region (story items live in character/worlds/<world>/items/)
  Bicycle,
  MachBike,
  AcroBike,
  TownMap,
  TmCase,
  BerryPouch,
  FameChecker,
  TeachyTv,
  VsSeeker,
  WailmerPail,
  DexNav,
  SkyChart,
  JumpBoots,
  OldRod,
  GoodRod,
  SuperRod,
  Itemfinder,
  CoinCase,
  PokeFlute,
  HelixFossil,
  DomeFossil,
  OldAmber,
  HM01Cut,
  HM02Fly,
  HM03Surf,
  HM04Strength,
  HM05Flash,
  HM06RockSmash,
  HM07Waterfall,
  HM08Dive,
};
