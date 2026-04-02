/**
 * Red/Blue level-up learnsets, keyed by uppercase species name.
 * Each entry is [level, moveName] where moveName is the authoritative name
 * string obtained from the move class.
 */
import Absorb from '../moves/moves/absorb.js';
import Acid from '../moves/moves/acid.js';
import AcidArmor from '../moves/moves/acid-armor.js';
import Agility from '../moves/moves/agility.js';
import Amnesia from '../moves/moves/amnesia.js';
import AuroraBeam from '../moves/moves/aurora-beam.js';
import Barrage from '../moves/moves/barrage.js';
import Barrier from '../moves/moves/barrier.js';
import Bind from '../moves/moves/bind.js';
import Bite from '../moves/moves/bite.js';
import Blizzard from '../moves/moves/blizzard.js';
import BodySlam from '../moves/moves/body-slam.js';
import BoneClub from '../moves/moves/bone-club.js';
import Bonemerang from '../moves/moves/bonemerang.js';
import Bubble from '../moves/moves/bubble.js';
import BubbleBeam from '../moves/moves/bubble-beam.js';
import Clamp from '../moves/moves/clamp.js';
import CometPunch from '../moves/moves/comet-punch.js';
import ConfuseRay from '../moves/moves/confuse-ray.js';
import Confusion from '../moves/moves/confusion.js';
import Constrict from '../moves/moves/constrict.js';
import Conversion from '../moves/moves/conversion.js';
import Counter from '../moves/moves/counter.js';
import Crabhammer from '../moves/moves/crabhammer.js';
import CrossChop from '../moves/moves/cross-chop.js';
import DefenseCurl from '../moves/moves/defense-curl.js';
import Dig from '../moves/moves/dig.js';
import Disable from '../moves/moves/disable.js';
import DoubleEdge from '../moves/moves/double-edge.js';
import DoubleKick from '../moves/moves/double-kick.js';
import DoubleSlap from '../moves/moves/double-slap.js';
import DoubleTeam from '../moves/moves/double-team.js';
import DragonRage from '../moves/moves/dragon-rage.js';
import DreamEater from '../moves/moves/dream-eater.js';
import DrillPeck from '../moves/moves/drill-peck.js';
import Earthquake from '../moves/moves/earthquake.js';
import EggBomb from '../moves/moves/egg-bomb.js';
import Ember from '../moves/moves/ember.js';
import Explosion from '../moves/moves/explosion.js';
import FireBlast from '../moves/moves/fire-blast.js';
import FirePunch from '../moves/moves/fire-punch.js';
import FireSpin from '../moves/moves/fire-spin.js';
import Fissure from '../moves/moves/fissure.js';
import Flamethrower from '../moves/moves/flamethrower.js';
import FocusEnergy from '../moves/moves/focus-energy.js';
import FuryAttack from '../moves/moves/fury-attack.js';
import FurySwipes from '../moves/moves/fury-swipes.js';
import Glare from '../moves/moves/glare.js';
import Growl from '../moves/moves/growl.js';
import Growth from '../moves/moves/growth.js';
import Guillotine from '../moves/moves/guillotine.js';
import Gust from '../moves/moves/gust.js';
import Harden from '../moves/moves/harden.js';
import Haze from '../moves/moves/haze.js';
import Headbutt from '../moves/moves/headbutt.js';
import HighJumpKick from '../moves/moves/high-jump-kick.js';
import HornAttack from '../moves/moves/horn-attack.js';
import HornDrill from '../moves/moves/horn-drill.js';
import HydroPump from '../moves/moves/hydro-pump.js';
import HyperBeam from '../moves/moves/hyper-beam.js';
import HyperFang from '../moves/moves/hyper-fang.js';
import Hypnosis from '../moves/moves/hypnosis.js';
import IceBeam from '../moves/moves/ice-beam.js';
import IcePunch from '../moves/moves/ice-punch.js';
import JumpKick from '../moves/moves/jump-kick.js';
import KarateChop from '../moves/moves/karate-chop.js';
import LeechLife from '../moves/moves/leech-life.js';
import LeechSeed from '../moves/moves/leech-seed.js';
import Leer from '../moves/moves/leer.js';
import Lick from '../moves/moves/lick.js';
import LightScreen from '../moves/moves/light-screen.js';
import LowKick from '../moves/moves/low-kick.js';
import Meditate from '../moves/moves/meditate.js';
import MegaDrain from '../moves/moves/mega-drain.js';
import MegaKick from '../moves/moves/mega-kick.js';
import MegaPunch from '../moves/moves/mega-punch.js';
import Metronome from '../moves/moves/metronome.js';
import Mimic from '../moves/moves/mimic.js';
import Minimize from '../moves/moves/minimize.js';
import MirrorMove from '../moves/moves/mirror-move.js';
import Mist from '../moves/moves/mist.js';
import NightShade from '../moves/moves/night-shade.js';
import PayDay from '../moves/moves/pay-day.js';
import Peck from '../moves/moves/peck.js';
import PetalDance from '../moves/moves/petal-dance.js';
import PinMissile from '../moves/moves/pin-missile.js';
import PoisonGas from '../moves/moves/poison-gas.js';
import PoisonPowder from '../moves/moves/poison-powder.js';
import PoisonSting from '../moves/moves/poison-sting.js';
import Pound from '../moves/moves/pound.js';
import Psybeam from '../moves/moves/psybeam.js';
import Psychic from '../moves/moves/psychic.js';
import Psywave from '../moves/moves/psywave.js';
import QuickAttack from '../moves/moves/quick-attack.js';
import Rage from '../moves/moves/rage.js';
import RainDance from '../moves/moves/rain-dance.js';
import RazorLeaf from '../moves/moves/razor-leaf.js';
import Recover from '../moves/moves/recover.js';
import Reflect from '../moves/moves/reflect.js';
import Rest from '../moves/moves/rest.js';
import Roar from '../moves/moves/roar.js';
import RockThrow from '../moves/moves/rock-throw.js';
import RollingKick from '../moves/moves/rolling-kick.js';
import SandAttack from '../moves/moves/sand-attack.js';
import Scratch from '../moves/moves/scratch.js';
import Screech from '../moves/moves/screech.js';
import SeismicToss from '../moves/moves/seismic-toss.js';
import SelfDestruct from '../moves/moves/self-destruct.js';
import Sharpen from '../moves/moves/sharpen.js';
import Sing from '../moves/moves/sing.js';
import SkullBash from '../moves/moves/skull-bash.js';
import Slam from '../moves/moves/slam.js';
import Slash from '../moves/moves/slash.js';
import SleepPowder from '../moves/moves/sleep-powder.js';
import Sludge from '../moves/moves/sludge.js';
import Smog from '../moves/moves/smog.js';
import Smokescreen from '../moves/moves/smokescreen.js';
import SoftBoiled from '../moves/moves/soft-boiled.js';
import SolarBeam from '../moves/moves/solar-beam.js';
import SonicBoom from '../moves/moves/sonic-boom.js';
import SpikeCannon from '../moves/moves/spike-cannon.js';
import Splash from '../moves/moves/splash.js';
import Spore from '../moves/moves/spore.js';
import Stomp from '../moves/moves/stomp.js';
import StringShot from '../moves/moves/string-shot.js';
import StunSpore from '../moves/moves/stun-spore.js';
import Submission from '../moves/moves/submission.js';
import Substitute from '../moves/moves/substitute.js';
import SuperFang from '../moves/moves/super-fang.js';
import Supersonic from '../moves/moves/supersonic.js';
import Surf from '../moves/moves/surf.js';
import Swift from '../moves/moves/swift.js';
import SwordsDance from '../moves/moves/swords-dance.js';
import Tackle from '../moves/moves/tackle.js';
import TailWhip from '../moves/moves/tail-whip.js';
import TakeDown from '../moves/moves/take-down.js';
import Teleport from '../moves/moves/teleport.js';
import Thrash from '../moves/moves/thrash.js';
import Thunder from '../moves/moves/thunder.js';
import ThunderPunch from '../moves/moves/thunder-punch.js';
import ThunderShock from '../moves/moves/thunder-shock.js';
import ThunderWave from '../moves/moves/thunder-wave.js';
import Thunderbolt from '../moves/moves/thunderbolt.js';
import Transform from '../moves/moves/transform.js';
import TriAttack from '../moves/moves/tri-attack.js';
import Twineedle from '../moves/moves/twineedle.js';
import VineWhip from '../moves/moves/vine-whip.js';
import ViceGrip from '../moves/moves/vice-grip.js';
import WaterGun from '../moves/moves/water-gun.js';
import Waterfall from '../moves/moves/waterfall.js';
import Whirlwind from '../moves/moves/whirlwind.js';
import WingAttack from '../moves/moves/wing-attack.js';
import Withdraw from '../moves/moves/withdraw.js';
import Wrap from '../moves/moves/wrap.js';

export const RBY_LEARNSETS = {
  BULBASAUR: [[1, new Tackle().name], [1, new Growl().name], [7, new LeechSeed().name], [13, new VineWhip().name], [22, new PoisonPowder().name], [29, new RazorLeaf().name], [38, new Growth().name], [46, new SleepPowder().name], [53, new SolarBeam().name]],
  IVYSAUR: [[1, new Tackle().name], [1, new Growl().name], [1, new LeechSeed().name], [13, new VineWhip().name], [22, new PoisonPowder().name], [30, new RazorLeaf().name], [43, new Growth().name], [46, new SleepPowder().name], [53, new SolarBeam().name]],
  VENUSAUR: [[1, new Tackle().name], [1, new Growl().name], [1, new LeechSeed().name], [1, new VineWhip().name], [22, new PoisonPowder().name], [32, new RazorLeaf().name], [40, new Growth().name], [48, new SleepPowder().name], [55, new SolarBeam().name]],
  CHARMANDER: [[1, new Scratch().name], [1, new Growl().name], [9, new Ember().name], [15, new Leer().name], [22, new Rage().name], [30, new Slash().name], [38, new Flamethrower().name], [46, new FireSpin().name]],
  CHARMELEON: [[1, new Scratch().name], [1, new Growl().name], [1, new Ember().name], [1, new Leer().name], [22, new Rage().name], [30, new Slash().name], [38, new Flamethrower().name], [46, new FireSpin().name]],
  CHARIZARD: [[1, new Scratch().name], [1, new Growl().name], [1, new Ember().name], [1, new Leer().name], [36, new Rage().name], [46, new Slash().name], [55, new Flamethrower().name], [61, new FireSpin().name]],
  SQUIRTLE: [[1, new Tackle().name], [1, new TailWhip().name], [8, new Bubble().name], [15, new WaterGun().name], [22, new Bite().name], [28, new Withdraw().name], [35, new SkullBash().name], [42, new HydroPump().name]],
  WARTORTLE: [[1, new Tackle().name], [1, new TailWhip().name], [1, new Bubble().name], [15, new WaterGun().name], [22, new Bite().name], [28, new Withdraw().name], [41, new SkullBash().name], [47, new HydroPump().name]],
  BLASTOISE: [[1, new Tackle().name], [1, new TailWhip().name], [1, new Bubble().name], [1, new WaterGun().name], [1, new Bite().name], [1, new Withdraw().name], [1, new SkullBash().name], [52, new HydroPump().name]],
  CATERPIE: [[1, new Tackle().name], [1, new StringShot().name]],
  METAPOD: [[1, new Harden().name]],
  BUTTERFREE: [[1, new Confusion().name], [12, new PoisonPowder().name], [15, new StunSpore().name], [16, new SleepPowder().name], [19, new Supersonic().name], [26, new Whirlwind().name], [32, new Psybeam().name]],
  WEEDLE: [[1, new PoisonSting().name], [1, new StringShot().name]],
  KAKUNA: [[1, new Harden().name]],
  BEEDRILL: [[1, new FuryAttack().name], [20, new Twineedle().name], [35, new Agility().name]],
  PIDGEY: [[1, new Gust().name], [5, new SandAttack().name], [12, new QuickAttack().name], [19, new Whirlwind().name], [28, new WingAttack().name], [36, new Agility().name], [44, new MirrorMove().name]],
  PIDGEOTTO: [[1, new Gust().name], [1, new SandAttack().name], [12, new QuickAttack().name], [19, new Whirlwind().name], [28, new WingAttack().name], [36, new Agility().name], [44, new MirrorMove().name]],
  PIDGEOT: [[1, new Gust().name], [1, new SandAttack().name], [1, new QuickAttack().name], [1, new Whirlwind().name], [1, new WingAttack().name], [38, new Agility().name], [44, new MirrorMove().name]],
  RATTATA: [[1, new Tackle().name], [7, new QuickAttack().name], [14, new HyperFang().name], [23, new FocusEnergy().name], [34, new SuperFang().name]],
  RATICATE: [[1, new Tackle().name], [1, new QuickAttack().name], [1, new HyperFang().name], [27, new FocusEnergy().name], [38, new SuperFang().name], [49, new HyperBeam().name]],
  SPEAROW: [[1, new Peck().name], [9, new Growl().name], [15, new Leer().name], [22, new FuryAttack().name], [29, new MirrorMove().name], [36, new DrillPeck().name], [43, new Agility().name]],
  FEAROW: [[1, new Peck().name], [1, new Growl().name], [1, new Leer().name], [1, new FuryAttack().name], [25, new MirrorMove().name], [34, new DrillPeck().name], [43, new Agility().name]],
  EKANS: [[1, new Wrap().name], [1, new Leer().name], [9, new PoisonSting().name], [15, new Bite().name], [23, new Glare().name], [30, new Screech().name], [38, new Acid().name]],
  ARBOK: [[1, new Wrap().name], [1, new Leer().name], [1, new PoisonSting().name], [1, new Bite().name], [22, new Glare().name], [27, new Screech().name], [36, new Acid().name], [40, new Earthquake().name]],
  PIKACHU: [[1, new ThunderShock().name], [1, new Growl().name], [9, new ThunderWave().name], [26, new DoubleTeam().name], [33, new QuickAttack().name], [43, new Slam().name], [50, new Thunderbolt().name]],
  RAICHU: [[1, new ThunderShock().name], [1, new Growl().name], [1, new ThunderWave().name], [1, new DoubleTeam().name], [1, new QuickAttack().name], [1, new Slam().name], [1, new Thunderbolt().name]],
  SANDSHREW: [[1, new Scratch().name], [17, new SandAttack().name], [24, new Slash().name], [30, new PoisonSting().name], [38, new Swift().name]],
  SANDSLASH: [[1, new Scratch().name], [1, new SandAttack().name], [22, new Slash().name], [28, new PoisonSting().name], [40, new Swift().name]],
  NIDORAN_F: [[1, new Growl().name], [1, new Tackle().name], [14, new Scratch().name], [27, new PoisonSting().name], [40, new TailWhip().name]],
  NIDORINA: [[1, new Growl().name], [1, new Tackle().name], [1, new Scratch().name], [1, new PoisonSting().name], [38, new TailWhip().name]],
  NIDOQUEEN: [[1, new Tackle().name], [1, new Scratch().name], [1, new PoisonSting().name], [1, new TailWhip().name], [41, new BodySlam().name]],
  NIDORAN_M: [[1, new Leer().name], [1, new Tackle().name], [14, new HornAttack().name], [25, new PoisonSting().name], [38, new FocusEnergy().name]],
  NIDORINO: [[1, new Leer().name], [1, new Tackle().name], [1, new HornAttack().name], [1, new PoisonSting().name], [38, new FocusEnergy().name]],
  NIDOKING: [[1, new Tackle().name], [1, new HornAttack().name], [1, new PoisonSting().name], [1, new FocusEnergy().name], [41, new Thrash().name]],
  CLEFAIRY: [[1, new Pound().name], [1, new Growl().name], [13, new Sing().name], [18, new DoubleSlap().name], [24, new Minimize().name], [31, new Metronome().name], [38, new DefenseCurl().name], [44, new SoftBoiled().name]],
  CLEFABLE: [[1, new Pound().name], [1, new Growl().name], [1, new Sing().name], [1, new DoubleSlap().name], [1, new Minimize().name], [1, new Metronome().name], [1, new DefenseCurl().name], [1, new SoftBoiled().name]],
  VULPIX: [[1, new Ember().name], [1, new TailWhip().name], [16, new QuickAttack().name], [22, new Roar().name], [28, new ConfuseRay().name], [35, new Flamethrower().name], [42, new FireSpin().name]],
  NINETALES: [[1, new Ember().name], [1, new TailWhip().name], [1, new QuickAttack().name], [1, new Roar().name], [1, new ConfuseRay().name], [1, new Flamethrower().name], [1, new FireSpin().name]],
  JIGGLYPUFF: [[1, new Sing().name], [9, new Pound().name], [14, new Disable().name], [19, new DefenseCurl().name], [29, new DoubleSlap().name], [39, new Rest().name], [44, new BodySlam().name], [49, new DoubleEdge().name]],
  WIGGLYTUFF: [[1, new Sing().name], [1, new Pound().name], [1, new Disable().name], [1, new DefenseCurl().name], [1, new DoubleSlap().name], [1, new Rest().name], [1, new BodySlam().name], [1, new DoubleEdge().name]],
  ZUBAT: [[1, new LeechLife().name], [1, new Supersonic().name], [21, new Bite().name], [32, new WingAttack().name], [43, new ConfuseRay().name]],
  GOLBAT: [[1, new LeechLife().name], [1, new Supersonic().name], [1, new Bite().name], [1, new WingAttack().name], [43, new ConfuseRay().name]],
  ODDISH: [[1, new Absorb().name], [15, new PoisonPowder().name], [17, new SleepPowder().name], [19, new StunSpore().name], [24, new MegaDrain().name], [33, new Acid().name], [46, new PetalDance().name], [54, new SolarBeam().name]],
  GLOOM: [[1, new Absorb().name], [1, new PoisonPowder().name], [1, new SleepPowder().name], [1, new StunSpore().name], [29, new MegaDrain().name], [38, new Acid().name], [49, new PetalDance().name], [58, new SolarBeam().name]],
  VILEPLUME: [[1, new Absorb().name], [1, new PoisonPowder().name], [1, new SleepPowder().name], [1, new StunSpore().name], [1, new MegaDrain().name], [1, new Acid().name], [1, new PetalDance().name]],
  PARAS: [[1, new Scratch().name], [1, new StunSpore().name], [13, new LeechLife().name], [20, new Spore().name], [27, new Slash().name], [34, new Growth().name]],
  PARASECT: [[1, new Scratch().name], [1, new StunSpore().name], [1, new LeechLife().name], [1, new Spore().name], [27, new Slash().name], [34, new Growth().name]],
  VENONAT: [[1, new Tackle().name], [1, new Disable().name], [1, new Supersonic().name], [26, new Confusion().name], [36, new PoisonPowder().name], [46, new LeechLife().name], [50, new SleepPowder().name], [54, new Psybeam().name]],
  VENOMOTH: [[1, new Tackle().name], [1, new Disable().name], [1, new Supersonic().name], [1, new Confusion().name], [1, new PoisonPowder().name], [1, new LeechLife().name], [1, new SleepPowder().name], [1, new Psybeam().name]],
  DIGLETT: [[1, new Scratch().name], [1, new Growl().name], [9, new Dig().name], [17, new SandAttack().name], [25, new Slash().name], [33, new Earthquake().name], [41, new Fissure().name]],
  DUGTRIO: [[1, new Scratch().name], [1, new Growl().name], [1, new Dig().name], [1, new SandAttack().name], [25, new Slash().name], [33, new Earthquake().name], [41, new Fissure().name]],
  MEOWTH: [[1, new Scratch().name], [1, new Growl().name], [12, new PayDay().name], [17, new Screech().name], [24, new Bite().name], [30, new Slash().name]],
  PERSIAN: [[1, new Scratch().name], [1, new Growl().name], [1, new PayDay().name], [1, new Screech().name], [1, new Bite().name], [1, new Slash().name]],
  PSYDUCK: [[1, new Scratch().name], [1, new TailWhip().name], [28, new Disable().name], [31, new Confusion().name], [36, new FurySwipes().name], [43, new Screech().name], [54, new Amnesia().name]],
  GOLDUCK: [[1, new Scratch().name], [1, new TailWhip().name], [1, new Disable().name], [1, new Confusion().name], [1, new FurySwipes().name], [1, new Screech().name], [1, new Amnesia().name]],
  MANKEY: [[1, new Scratch().name], [1, new Leer().name], [9, new KarateChop().name], [15, new FurySwipes().name], [21, new FocusEnergy().name], [27, new SeismicToss().name], [33, new Thrash().name], [40, new Screech().name], [48, new Submission().name], [55, new CrossChop().name]],
  PRIMEAPE: [[1, new Scratch().name], [1, new Leer().name], [1, new KarateChop().name], [1, new FurySwipes().name], [1, new FocusEnergy().name], [1, new SeismicToss().name], [33, new Thrash().name], [40, new Screech().name], [48, new Submission().name], [55, new CrossChop().name], [64, new HyperBeam().name]],
  GROWLITHE: [[1, new Bite().name], [1, new Roar().name], [9, new Ember().name], [23, new Leer().name], [30, new TakeDown().name], [39, new Agility().name], [50, new Flamethrower().name]],
  ARCANINE: [[1, new Bite().name], [1, new Roar().name], [1, new Ember().name], [1, new Leer().name], [1, new TakeDown().name], [1, new Agility().name], [1, new Flamethrower().name]],
  POLIWAG: [[1, new WaterGun().name], [16, new Hypnosis().name], [19, new BubbleBeam().name], [25, new DoubleSlap().name], [31, new RainDance().name], [37, new BodySlam().name], [40, new Amnesia().name], [45, new HydroPump().name]],
  POLIWHIRL: [[1, new WaterGun().name], [1, new Hypnosis().name], [1, new BubbleBeam().name], [1, new DoubleSlap().name], [33, new Amnesia().name], [40, new BodySlam().name], [52, new HydroPump().name]],
  POLIWRATH: [[1, new WaterGun().name], [1, new Hypnosis().name], [1, new BubbleBeam().name], [1, new DoubleSlap().name], [1, new Amnesia().name], [1, new BodySlam().name], [1, new HydroPump().name]],
  ABRA: [[1, new Teleport().name]],
  KADABRA: [[1, new Teleport().name], [16, new Confusion().name], [20, new Disable().name], [27, new Psybeam().name], [31, new Recover().name], [38, new Psychic().name], [42, new Reflect().name]],
  ALAKAZAM: [[1, new Teleport().name], [1, new Confusion().name], [1, new Disable().name], [1, new Psybeam().name], [1, new Recover().name], [1, new Psychic().name], [1, new Reflect().name]],
  MACHOP: [[1, new KarateChop().name], [20, new LowKick().name], [25, new SeismicToss().name], [32, new FocusEnergy().name], [39, new Submission().name], [46, new TakeDown().name]],
  MACHOKE: [[1, new KarateChop().name], [1, new LowKick().name], [1, new SeismicToss().name], [1, new FocusEnergy().name], [36, new Submission().name], [44, new CrossChop().name]],
  MACHAMP: [[1, new KarateChop().name], [1, new LowKick().name], [1, new SeismicToss().name], [1, new FocusEnergy().name], [1, new Submission().name], [1, new CrossChop().name]],
  BELLSPROUT: [[1, new VineWhip().name], [1, new Growth().name], [15, new Wrap().name], [19, new SleepPowder().name], [22, new PoisonPowder().name], [26, new StunSpore().name], [33, new Acid().name], [39, new Slam().name], [45, new RazorLeaf().name]],
  WEEPINBELL: [[1, new VineWhip().name], [1, new Growth().name], [1, new Wrap().name], [1, new SleepPowder().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [34, new Acid().name], [39, new Slam().name], [48, new RazorLeaf().name]],
  VICTREEBEL: [[1, new VineWhip().name], [1, new Growth().name], [1, new Wrap().name], [1, new SleepPowder().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [1, new Acid().name], [1, new Slam().name], [1, new RazorLeaf().name]],
  TENTACOOL: [[1, new Acid().name], [7, new Supersonic().name], [18, new Wrap().name], [22, new PoisonSting().name], [30, new WaterGun().name], [38, new Constrict().name], [43, new Barrier().name], [48, new Screech().name], [54, new HydroPump().name]],
  TENTACRUEL: [[1, new Acid().name], [1, new Supersonic().name], [1, new Wrap().name], [1, new PoisonSting().name], [1, new WaterGun().name], [1, new Constrict().name], [1, new Barrier().name], [1, new Screech().name], [1, new HydroPump().name]],
  GEODUDE: [[1, new Tackle().name], [11, new DefenseCurl().name], [16, new RockThrow().name], [21, new SelfDestruct().name], [26, new Harden().name], [31, new Earthquake().name], [36, new Explosion().name]],
  GRAVELER: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new RockThrow().name], [1, new SelfDestruct().name], [1, new Harden().name], [29, new Earthquake().name], [36, new Explosion().name]],
  GOLEM: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new RockThrow().name], [1, new SelfDestruct().name], [1, new Harden().name], [1, new Earthquake().name], [1, new Explosion().name]],
  PONYTA: [[1, new Ember().name], [30, new TailWhip().name], [32, new Stomp().name], [35, new Growl().name], [39, new FireSpin().name], [43, new TakeDown().name], [48, new Agility().name], [55, new Flamethrower().name]],
  RAPIDASH: [[1, new Ember().name], [1, new TailWhip().name], [1, new Stomp().name], [1, new Growl().name], [1, new FireSpin().name], [1, new TakeDown().name], [1, new Agility().name], [1, new Flamethrower().name]],
  SLOWPOKE: [[1, new Tackle().name], [18, new Growl().name], [22, new WaterGun().name], [27, new Disable().name], [33, new Headbutt().name], [37, new Amnesia().name], [40, new Psychic().name], [45, new Surf().name]],
  SLOWBRO: [[1, new Tackle().name], [1, new Growl().name], [1, new WaterGun().name], [1, new Disable().name], [1, new Headbutt().name], [1, new Amnesia().name], [1, new Psychic().name], [1, new Surf().name]],
  MAGNEMITE: [[1, new Tackle().name], [21, new SonicBoom().name], [25, new ThunderShock().name], [29, new Supersonic().name], [35, new ThunderWave().name], [41, new Swift().name], [51, new Screech().name]],
  MAGNETON: [[1, new Tackle().name], [1, new SonicBoom().name], [1, new ThunderShock().name], [1, new Supersonic().name], [1, new ThunderWave().name], [1, new Swift().name], [1, new Screech().name]],
  FARFETCHD: [[1, new Peck().name], [1, new SandAttack().name], [27, new Leer().name], [31, new FuryAttack().name], [25, new Slash().name], [34, new SwordsDance().name], [48, new Agility().name]],
  DODUO: [[1, new Peck().name], [20, new Growl().name], [24, new FuryAttack().name], [30, new DrillPeck().name], [36, new Rage().name], [40, new TriAttack().name], [45, new Agility().name]],
  DODRIO: [[1, new Peck().name], [1, new Growl().name], [1, new FuryAttack().name], [1, new DrillPeck().name], [1, new Rage().name], [1, new TriAttack().name], [1, new Agility().name]],
  SEEL: [[1, new Headbutt().name], [30, new Growl().name], [35, new AuroraBeam().name], [40, new Rest().name], [44, new TakeDown().name], [50, new IceBeam().name]],
  DEWGONG: [[1, new Headbutt().name], [1, new Growl().name], [1, new AuroraBeam().name], [1, new Rest().name], [1, new TakeDown().name], [1, new IceBeam().name]],
  GRIMER: [[1, new Pound().name], [1, new Disable().name], [30, new Harden().name], [35, new Minimize().name], [40, new Sludge().name], [45, new Screech().name], [50, new AcidArmor().name], [55, new Explosion().name]],
  MUK: [[1, new Pound().name], [1, new Disable().name], [1, new Harden().name], [1, new Minimize().name], [1, new Sludge().name], [1, new Screech().name], [1, new AcidArmor().name], [1, new Explosion().name]],
  SHELLDER: [[1, new Tackle().name], [1, new Withdraw().name], [18, new Supersonic().name], [23, new Clamp().name], [30, new AuroraBeam().name], [39, new Leer().name], [50, new IceBeam().name]],
  CLOYSTER: [[1, new Tackle().name], [1, new Withdraw().name], [1, new Supersonic().name], [1, new Clamp().name], [1, new AuroraBeam().name], [1, new Leer().name], [1, new IceBeam().name]],
  GASTLY: [[1, new Lick().name], [27, new NightShade().name], [35, new Hypnosis().name], [42, new ConfuseRay().name], [50, new DreamEater().name]],
  HAUNTER: [[1, new Lick().name], [1, new NightShade().name], [1, new Hypnosis().name], [1, new ConfuseRay().name], [1, new DreamEater().name]],
  GENGAR: [[1, new Lick().name], [1, new NightShade().name], [1, new Hypnosis().name], [1, new ConfuseRay().name], [1, new DreamEater().name]],
  ONIX: [[1, new Tackle().name], [1, new Screech().name], [15, new Bind().name], [19, new RockThrow().name], [25, new Rage().name], [33, new Slam().name], [43, new Harden().name]],
  DROWZEE: [[1, new Pound().name], [1, new Hypnosis().name], [12, new Disable().name], [17, new Confusion().name], [24, new Headbutt().name], [29, new PoisonGas().name], [32, new Psychic().name], [37, new Meditate().name]],
  HYPNO: [[1, new Pound().name], [1, new Hypnosis().name], [1, new Disable().name], [1, new Confusion().name], [1, new Headbutt().name], [1, new PoisonGas().name], [1, new Psychic().name], [1, new Meditate().name]],
  KRABBY: [[1, new Bubble().name], [1, new Leer().name], [20, new ViceGrip().name], [25, new Harden().name], [30, new Stomp().name], [35, new Crabhammer().name], [40, new Guillotine().name]],
  KINGLER: [[1, new Bubble().name], [1, new Leer().name], [1, new ViceGrip().name], [1, new Harden().name], [1, new Stomp().name], [1, new Crabhammer().name], [1, new Guillotine().name]],
  VOLTORB: [[1, new Tackle().name], [17, new SonicBoom().name], [22, new SelfDestruct().name], [29, new LightScreen().name], [36, new Swift().name], [40, new Screech().name], [46, new Explosion().name]],
  ELECTRODE: [[1, new Tackle().name], [1, new SonicBoom().name], [1, new SelfDestruct().name], [1, new LightScreen().name], [1, new Swift().name], [1, new Screech().name], [1, new Explosion().name]],
  EXEGGCUTE: [[1, new Barrage().name], [1, new Hypnosis().name], [25, new Reflect().name], [28, new LeechSeed().name], [32, new StunSpore().name], [37, new Psybeam().name], [42, new SleepPowder().name], [48, new SolarBeam().name]],
  EXEGGUTOR: [[1, new Barrage().name], [1, new Hypnosis().name], [1, new Reflect().name], [1, new LeechSeed().name], [1, new StunSpore().name], [1, new Psybeam().name], [1, new SleepPowder().name], [1, new SolarBeam().name]],
  CUBONE: [[1, new Growl().name], [1, new BoneClub().name], [25, new Headbutt().name], [31, new Leer().name], [38, new FocusEnergy().name], [43, new Thrash().name], [46, new Bonemerang().name], [50, new Rage().name]],
  MAROWAK: [[1, new Growl().name], [1, new BoneClub().name], [1, new Headbutt().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new Thrash().name], [1, new Bonemerang().name], [1, new Rage().name]],
  HITMONLEE: [[1, new DoubleKick().name], [33, new RollingKick().name], [38, new JumpKick().name], [43, new FocusEnergy().name], [48, new HighJumpKick().name], [53, new MegaKick().name], [58, new Counter().name]],
  HITMONCHAN: [[1, new CometPunch().name], [33, new FirePunch().name], [38, new IcePunch().name], [43, new ThunderPunch().name], [48, new MegaPunch().name], [53, new Counter().name]],
  LICKITUNG: [[1, new Lick().name], [1, new Growl().name], [7, new Supersonic().name], [13, new Disable().name], [25, new Slam().name], [31, new Screech().name], [43, new DefenseCurl().name], [51, new Stomp().name], [59, new BodySlam().name]],
  KOFFING: [[1, new Tackle().name], [1, new Smog().name], [37, new Sludge().name], [40, new Smokescreen().name], [45, new SelfDestruct().name], [48, new Haze().name], [53, new Explosion().name]],
  WEEZING: [[1, new Tackle().name], [1, new Smog().name], [1, new Sludge().name], [1, new Smokescreen().name], [1, new SelfDestruct().name], [1, new Haze().name], [1, new Explosion().name]],
  RHYHORN: [[1, new HornAttack().name], [30, new Stomp().name], [35, new TailWhip().name], [40, new FuryAttack().name], [45, new HornDrill().name], [50, new Leer().name], [55, new TakeDown().name]],
  RHYDON: [[1, new HornAttack().name], [1, new Stomp().name], [1, new TailWhip().name], [1, new FuryAttack().name], [1, new HornDrill().name], [1, new Leer().name], [1, new TakeDown().name]],
  CHANSEY: [[1, new Pound().name], [1, new Growl().name], [24, new TailWhip().name], [30, new Sing().name], [38, new EggBomb().name], [44, new DoubleSlap().name], [48, new Minimize().name], [54, new DefenseCurl().name], [60, new LightScreen().name], [66, new DoubleEdge().name], [76, new SoftBoiled().name]],
  TANGELA: [[1, new Constrict().name], [1, new Absorb().name], [29, new VineWhip().name], [32, new StunSpore().name], [36, new SleepPowder().name], [39, new Slam().name], [45, new Growth().name], [49, new MegaDrain().name]],
  KANGASKHAN: [[1, new CometPunch().name], [1, new Leer().name], [26, new MegaPunch().name], [32, new Screech().name], [32, new Stomp().name], [37, new Rage().name], [43, new TailWhip().name], [45, new Bite().name], [49, new DoubleEdge().name]],
  HORSEA: [[1, new Bubble().name], [19, new Smokescreen().name], [24, new Leer().name], [30, new WaterGun().name], [37, new Agility().name], [45, new HydroPump().name]],
  SEADRA: [[1, new Bubble().name], [1, new Smokescreen().name], [1, new Leer().name], [1, new WaterGun().name], [1, new Agility().name], [1, new HydroPump().name]],
  GOLDEEN: [[1, new Peck().name], [1, new TailWhip().name], [19, new Supersonic().name], [24, new HornAttack().name], [28, new FuryAttack().name], [38, new Waterfall().name], [43, new HornDrill().name], [50, new Agility().name]],
  SEAKING: [[1, new Peck().name], [1, new TailWhip().name], [1, new Supersonic().name], [1, new HornAttack().name], [1, new FuryAttack().name], [1, new Waterfall().name], [1, new HornDrill().name], [1, new Agility().name]],
  STARYU: [[1, new Tackle().name], [1, new WaterGun().name], [22, new Harden().name], [27, new Minimize().name], [32, new LightScreen().name], [36, new Swift().name], [40, new Psywave().name], [46, new Psychic().name]],
  STARMIE: [[1, new Tackle().name], [1, new WaterGun().name], [1, new Harden().name], [1, new Minimize().name], [1, new LightScreen().name], [1, new Swift().name], [1, new Psywave().name], [1, new Psychic().name]],
  MR_MIME: [[1, new Confusion().name], [1, new Barrier().name], [23, new DoubleSlap().name], [27, new Meditate().name], [33, new Mimic().name], [39, new Substitute().name]],
  SCYTHER: [[1, new QuickAttack().name], [17, new Leer().name], [20, new FocusEnergy().name], [24, new DoubleTeam().name], [29, new Slash().name], [33, new SwordsDance().name], [38, new Agility().name], [45, new WingAttack().name]],
  JYNX: [[1, new Pound().name], [1, new Lick().name], [18, new DoubleSlap().name], [23, new IcePunch().name], [31, new BodySlam().name], [39, new Thrash().name], [58, new Blizzard().name]],
  ELECTABUZZ: [[1, new ThunderShock().name], [1, new QuickAttack().name], [34, new ThunderPunch().name], [37, new Leer().name], [42, new Thunderbolt().name], [49, new Screech().name], [54, new Thunder().name]],
  MAGMAR: [[1, new Ember().name], [36, new Leer().name], [39, new Smog().name], [43, new Smokescreen().name], [48, new FirePunch().name], [52, new ConfuseRay().name], [55, new FireBlast().name]],
  PINSIR: [[1, new ViceGrip().name], [25, new SeismicToss().name], [30, new FocusEnergy().name], [36, new Slash().name], [43, new SwordsDance().name], [48, new HyperBeam().name]],
  TAUROS: [[1, new Tackle().name], [21, new Stomp().name], [28, new TailWhip().name], [35, new Leer().name], [44, new Rage().name], [51, new TakeDown().name], [58, new Thrash().name]],
  MAGIKARP: [[1, new Splash().name], [15, new Tackle().name]],
  GYARADOS: [[1, new Tackle().name], [20, new DragonRage().name], [25, new Leer().name], [32, new HydroPump().name], [41, new HyperBeam().name], [52, new Blizzard().name]],
  EEVEE: [[1, new Tackle().name], [1, new TailWhip().name], [27, new SandAttack().name], [31, new Growl().name], [37, new QuickAttack().name], [45, new Bite().name]],
  VAPOREON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Bite().name], [42, new AcidArmor().name], [44, new WaterGun().name], [48, new Haze().name], [54, new Mist().name], [54, new HydroPump().name]],
  JOLTEON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Bite().name], [42, new DoubleKick().name], [44, new ThunderShock().name], [48, new PinMissile().name], [54, new Agility().name], [54, new Thunder().name]],
  FLAREON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Bite().name], [42, new Smog().name], [44, new Ember().name], [48, new Leer().name], [54, new FireSpin().name], [54, new Flamethrower().name]],
  PORYGON: [[1, new Tackle().name], [1, new Sharpen().name], [12, new Psybeam().name], [18, new Recover().name], [25, new Agility().name], [31, new TriAttack().name], [39, new Conversion().name]],
  OMANYTE: [[1, new WaterGun().name], [1, new Withdraw().name], [34, new HornAttack().name], [39, new Leer().name], [46, new SpikeCannon().name], [53, new AuroraBeam().name]],
  OMASTAR: [[1, new WaterGun().name], [1, new Withdraw().name], [1, new HornAttack().name], [1, new Leer().name], [1, new SpikeCannon().name], [1, new AuroraBeam().name]],
  KABUTO: [[1, new Scratch().name], [1, new Harden().name], [30, new Absorb().name], [35, new Slash().name], [40, new Screech().name], [45, new Leer().name], [50, new HydroPump().name]],
  KABUTOPS: [[1, new Scratch().name], [1, new Harden().name], [1, new Absorb().name], [1, new Slash().name], [1, new Screech().name], [1, new Leer().name], [1, new HydroPump().name]],
  AERODACTYL: [[1, new WingAttack().name], [1, new Agility().name], [33, new Supersonic().name], [38, new Bite().name], [45, new TakeDown().name], [54, new HyperBeam().name]],
  SNORLAX: [[1, new Headbutt().name], [1, new Amnesia().name], [35, new Rest().name], [41, new BodySlam().name], [48, new Harden().name], [56, new DoubleEdge().name]],
  ARTICUNO: [[1, new Peck().name], [1, new Leer().name], [51, new IceBeam().name], [55, new Agility().name], [60, new Mist().name], [65, new Blizzard().name]],
  ZAPDOS: [[1, new Peck().name], [1, new ThunderShock().name], [51, new Thunderbolt().name], [55, new Agility().name], [60, new LightScreen().name], [65, new Thunder().name]],
  MOLTRES: [[1, new Peck().name], [1, new Leer().name], [51, new FireSpin().name], [55, new Agility().name], [60, new Leer().name], [65, new FireBlast().name]],
  DRATINI: [[1, new Wrap().name], [1, new Leer().name], [10, new ThunderWave().name], [20, new Agility().name], [30, new Slam().name], [40, new DragonRage().name], [50, new HyperBeam().name]],
  DRAGONAIR: [[1, new Wrap().name], [1, new Leer().name], [1, new ThunderWave().name], [1, new Agility().name], [1, new Slam().name], [1, new DragonRage().name], [1, new HyperBeam().name]],
  DRAGONITE: [[1, new Wrap().name], [1, new Leer().name], [1, new ThunderWave().name], [1, new Agility().name], [1, new Slam().name], [1, new DragonRage().name], [1, new HyperBeam().name], [61, new Barrier().name]],
  MEWTWO: [[1, new Confusion().name], [1, new Disable().name], [1, new Swift().name], [63, new Psychic().name], [66, new Recover().name], [70, new Barrier().name], [75, new Mist().name], [81, new Amnesia().name]],
  MEW: [[1, new Pound().name], [10, new Transform().name], [20, new MegaPunch().name], [30, new Metronome().name], [40, new Psychic().name]]
};
