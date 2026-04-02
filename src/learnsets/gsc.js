/**
 * Gold/Silver/Crystal level-up learnsets, keyed by uppercase species name.
 * Each entry is [level, moveName] where moveName is the authoritative name
 * string obtained from the move class.
 */
import Absorb from '../moves/moves/absorb.js';
import Acid from '../moves/moves/acid.js';
import AcidArmor from '../moves/moves/acid-armor.js';
import Aeroblast from '../moves/moves/aeroblast.js';
import Agility from '../moves/moves/agility.js';
import AirCutter from '../moves/moves/air-cutter.js';
import Amnesia from '../moves/moves/amnesia.js';
import AncientPower from '../moves/moves/ancient-power.js';
import Astonish from '../moves/moves/astonish.js';
import Attract from '../moves/moves/attract.js';
import AuroraBeam from '../moves/moves/aurora-beam.js';
import Barrage from '../moves/moves/barrage.js';
import Barrier from '../moves/moves/barrier.js';
import BatonPass from '../moves/moves/baton-pass.js';
import BeatUp from '../moves/moves/beat-up.js';
import Bide from '../moves/moves/bide.js';
import Bind from '../moves/moves/bind.js';
import Bite from '../moves/moves/bite.js';
import Blizzard from '../moves/moves/blizzard.js';
import BodySlam from '../moves/moves/body-slam.js';
import BoneClub from '../moves/moves/bone-club.js';
import Bonemerang from '../moves/moves/bonemerang.js';
import Bubble from '../moves/moves/bubble.js';
import BubbleBeam from '../moves/moves/bubble-beam.js';
import Charm from '../moves/moves/charm.js';
import Clamp from '../moves/moves/clamp.js';
import CometPunch from '../moves/moves/comet-punch.js';
import ConfuseRay from '../moves/moves/confuse-ray.js';
import Confusion from '../moves/moves/confusion.js';
import Constrict from '../moves/moves/constrict.js';
import Conversion from '../moves/moves/conversion.js';
import Conversion2 from '../moves/moves/conversion-2.js';
import CottonSpore from '../moves/moves/cotton-spore.js';
import Counter from '../moves/moves/counter.js';
import Crabhammer from '../moves/moves/crabhammer.js';
import CrossChop from '../moves/moves/cross-chop.js';
import Crunch from '../moves/moves/crunch.js';
import DefenseCurl from '../moves/moves/defense-curl.js';
import DestinyBond from '../moves/moves/destiny-bond.js';
import Detect from '../moves/moves/detect.js';
import Dig from '../moves/moves/dig.js';
import Disable from '../moves/moves/disable.js';
import DoubleEdge from '../moves/moves/double-edge.js';
import DoubleKick from '../moves/moves/double-kick.js';
import DoubleSlap from '../moves/moves/double-slap.js';
import DoubleTeam from '../moves/moves/double-team.js';
import DragonBreath from '../moves/moves/dragon-breath.js';
import DragonRage from '../moves/moves/dragon-rage.js';
import DreamEater from '../moves/moves/dream-eater.js';
import DrillPeck from '../moves/moves/drill-peck.js';
import DynamicPunch from '../moves/moves/dynamic-punch.js';
import Earthquake from '../moves/moves/earthquake.js';
import EggBomb from '../moves/moves/egg-bomb.js';
import Ember from '../moves/moves/ember.js';
import Encore from '../moves/moves/encore.js';
import Endure from '../moves/moves/endure.js';
import Eruption from '../moves/moves/eruption.js';
import Explosion from '../moves/moves/explosion.js';
import FeintAttack from '../moves/moves/feint-attack.js';
import FireBlast from '../moves/moves/fire-blast.js';
import FirePunch from '../moves/moves/fire-punch.js';
import FireSpin from '../moves/moves/fire-spin.js';
import Fissure from '../moves/moves/fissure.js';
import Flail from '../moves/moves/flail.js';
import FlameWheel from '../moves/moves/flame-wheel.js';
import Flamethrower from '../moves/moves/flamethrower.js';
import FocusEnergy from '../moves/moves/focus-energy.js';
import Foresight from '../moves/moves/foresight.js';
import FuryAttack from '../moves/moves/fury-attack.js';
import FuryCutter from '../moves/moves/fury-cutter.js';
import FurySwipes from '../moves/moves/fury-swipes.js';
import FutureSight from '../moves/moves/future-sight.js';
import GigaDrain from '../moves/moves/giga-drain.js';
import Glare from '../moves/moves/glare.js';
import Growl from '../moves/moves/growl.js';
import Growth from '../moves/moves/growth.js';
import Guillotine from '../moves/moves/guillotine.js';
import Gust from '../moves/moves/gust.js';
import Harden from '../moves/moves/harden.js';
import Haze from '../moves/moves/haze.js';
import Headbutt from '../moves/moves/headbutt.js';
import HealBell from '../moves/moves/heal-bell.js';
import HiddenPower from '../moves/moves/hidden-power.js';
import HighJumpKick from '../moves/moves/high-jump-kick.js';
import HornAttack from '../moves/moves/horn-attack.js';
import HornDrill from '../moves/moves/horn-drill.js';
import HydroPump from '../moves/moves/hydro-pump.js';
import HyperBeam from '../moves/moves/hyper-beam.js';
import HyperFang from '../moves/moves/hyper-fang.js';
import Hypnosis from '../moves/moves/hypnosis.js';
import IceBeam from '../moves/moves/ice-beam.js';
import IcePunch from '../moves/moves/ice-punch.js';
import IcyWind from '../moves/moves/icy-wind.js';
import IronTail from '../moves/moves/iron-tail.js';
import JumpKick from '../moves/moves/jump-kick.js';
import KarateChop from '../moves/moves/karate-chop.js';
import KnockOff from '../moves/moves/knock-off.js';
import LeechLife from '../moves/moves/leech-life.js';
import LeechSeed from '../moves/moves/leech-seed.js';
import Leer from '../moves/moves/leer.js';
import Lick from '../moves/moves/lick.js';
import LightScreen from '../moves/moves/light-screen.js';
import LockOn from '../moves/moves/lock-on.js';
import LovelyKiss from '../moves/moves/lovely-kiss.js';
import LowKick from '../moves/moves/low-kick.js';
import LuckyChant from '../moves/moves/lucky-chant.js';
import MagicalLeaf from '../moves/moves/magical-leaf.js';
import Magnitude from '../moves/moves/magnitude.js';
import MeanLook from '../moves/moves/mean-look.js';
import Meditate from '../moves/moves/meditate.js';
import MegaDrain from '../moves/moves/mega-drain.js';
import MegaKick from '../moves/moves/mega-kick.js';
import MegaPunch from '../moves/moves/mega-punch.js';
import Megahorn from '../moves/moves/megahorn.js';
import MetalClaw from '../moves/moves/metal-claw.js';
import Metronome from '../moves/moves/metronome.js';
import MilkDrink from '../moves/moves/milk-drink.js';
import Mimic from '../moves/moves/mimic.js';
import Minimize from '../moves/moves/minimize.js';
import MirrorCoat from '../moves/moves/mirror-coat.js';
import MirrorMove from '../moves/moves/mirror-move.js';
import Mist from '../moves/moves/mist.js';
import Moonlight from '../moves/moves/moonlight.js';
import MorningSun from '../moves/moves/morning-sun.js';
import MudSlap from '../moves/moves/mud-slap.js';
import NastyPlot from '../moves/moves/nasty-plot.js';
import NaturalGift from '../moves/moves/natural-gift.js';
import NightShade from '../moves/moves/night-shade.js';
import Octazooka from '../moves/moves/octazooka.js';
import OdorSleuth from '../moves/moves/odor-sleuth.js';
import PayDay from '../moves/moves/pay-day.js';
import Peck from '../moves/moves/peck.js';
import PerishSong from '../moves/moves/perish-song.js';
import PetalDance from '../moves/moves/petal-dance.js';
import PinMissile from '../moves/moves/pin-missile.js';
import PoisonGas from '../moves/moves/poison-gas.js';
import PoisonPowder from '../moves/moves/poison-powder.js';
import PoisonSting from '../moves/moves/poison-sting.js';
import Pound from '../moves/moves/pound.js';
import PowderSnow from '../moves/moves/powder-snow.js';
import Present from '../moves/moves/present.js';
import Protect from '../moves/moves/protect.js';
import Psybeam from '../moves/moves/psybeam.js';
import PsychUp from '../moves/moves/psych-up.js';
import Psychic from '../moves/moves/psychic.js';
import Psywave from '../moves/moves/psywave.js';
import QuickAttack from '../moves/moves/quick-attack.js';
import Rage from '../moves/moves/rage.js';
import RainDance from '../moves/moves/rain-dance.js';
import RapidSpin from '../moves/moves/rapid-spin.js';
import RazorLeaf from '../moves/moves/razor-leaf.js';
import Recover from '../moves/moves/recover.js';
import Reflect from '../moves/moves/reflect.js';
import Rest from '../moves/moves/rest.js';
import Revenge from '../moves/moves/revenge.js';
import Reversal from '../moves/moves/reversal.js';
import Roar from '../moves/moves/roar.js';
import RockSlide from '../moves/moves/rock-slide.js';
import RockThrow from '../moves/moves/rock-throw.js';
import RollingKick from '../moves/moves/rolling-kick.js';
import Rollout from '../moves/moves/rollout.js';
import SacredFire from '../moves/moves/sacred-fire.js';
import Safeguard from '../moves/moves/safeguard.js';
import SandAttack from '../moves/moves/sand-attack.js';
import SandTomb from '../moves/moves/sand-tomb.js';
import Sandstorm from '../moves/moves/sandstorm.js';
import ScaryFace from '../moves/moves/scary-face.js';
import Scratch from '../moves/moves/scratch.js';
import Screech from '../moves/moves/screech.js';
import SeismicToss from '../moves/moves/seismic-toss.js';
import SelfDestruct from '../moves/moves/self-destruct.js';
import ShadowBall from '../moves/moves/shadow-ball.js';
import Sharpen from '../moves/moves/sharpen.js';
import SignalBeam from '../moves/moves/signal-beam.js';
import SilverWind from '../moves/moves/silver-wind.js';
import Sing from '../moves/moves/sing.js';
import Sketch from '../moves/moves/sketch.js';
import SkullBash from '../moves/moves/skull-bash.js';
import Slam from '../moves/moves/slam.js';
import Slash from '../moves/moves/slash.js';
import SleepPowder from '../moves/moves/sleep-powder.js';
import Sludge from '../moves/moves/sludge.js';
import SludgeBomb from '../moves/moves/sludge-bomb.js';
import Smog from '../moves/moves/smog.js';
import Smokescreen from '../moves/moves/smokescreen.js';
import Snore from '../moves/moves/snore.js';
import SoftBoiled from '../moves/moves/soft-boiled.js';
import SolarBeam from '../moves/moves/solar-beam.js';
import SonicBoom from '../moves/moves/sonic-boom.js';
import Spark from '../moves/moves/spark.js';
import SpiderWeb from '../moves/moves/spider-web.js';
import SpikeCannon from '../moves/moves/spike-cannon.js';
import Spikes from '../moves/moves/spikes.js';
import Spite from '../moves/moves/spite.js';
import Splash from '../moves/moves/splash.js';
import Spore from '../moves/moves/spore.js';
import SteelWing from '../moves/moves/steel-wing.js';
import Stomp from '../moves/moves/stomp.js';
import StringShot from '../moves/moves/string-shot.js';
import StunSpore from '../moves/moves/stun-spore.js';
import Submission from '../moves/moves/submission.js';
import Substitute from '../moves/moves/substitute.js';
import SunnyDay from '../moves/moves/sunny-day.js';
import SuperFang from '../moves/moves/super-fang.js';
import Supersonic from '../moves/moves/supersonic.js';
import Surf from '../moves/moves/surf.js';
import Swagger from '../moves/moves/swagger.js';
import SweetKiss from '../moves/moves/sweet-kiss.js';
import SweetScent from '../moves/moves/sweet-scent.js';
import Swift from '../moves/moves/swift.js';
import SwordsDance from '../moves/moves/swords-dance.js';
import Synthesis from '../moves/moves/synthesis.js';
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
import ToxicSpikes from '../moves/moves/toxic-spikes.js';
import Transform from '../moves/moves/transform.js';
import TriAttack from '../moves/moves/tri-attack.js';
import Trick from '../moves/moves/trick.js';
import TripleKick from '../moves/moves/triple-kick.js';
import Twineedle from '../moves/moves/twineedle.js';
import VineWhip from '../moves/moves/vine-whip.js';
import ViceGrip from '../moves/moves/vice-grip.js';
import VitalThrow from '../moves/moves/vital-throw.js';
import WaterGun from '../moves/moves/water-gun.js';
import WaterPulse from '../moves/moves/water-pulse.js';
import WaterSport from '../moves/moves/water-sport.js';
import Waterfall from '../moves/moves/waterfall.js';
import Whirlpool from '../moves/moves/whirlpool.js';
import Whirlwind from '../moves/moves/whirlwind.js';
import WingAttack from '../moves/moves/wing-attack.js';
import Withdraw from '../moves/moves/withdraw.js';
import Wrap from '../moves/moves/wrap.js';
import ZenHeadbutt from '../moves/moves/zen-headbutt.js';

export const GSC_LEARNSETS = {
  BULBASAUR: [[1, new Tackle().name], [1, new Growl().name], [7, new LeechSeed().name], [13, new VineWhip().name], [20, new PoisonPowder().name], [22, new RazorLeaf().name], [29, new Growth().name], [38, new SleepPowder().name], [46, new SolarBeam().name]],
  IVYSAUR: [[1, new Tackle().name], [1, new Growl().name], [1, new LeechSeed().name], [13, new VineWhip().name], [20, new PoisonPowder().name], [23, new RazorLeaf().name], [32, new Growth().name], [40, new SleepPowder().name], [47, new SolarBeam().name]],
  VENUSAUR: [[1, new Tackle().name], [1, new Growl().name], [1, new LeechSeed().name], [1, new VineWhip().name], [23, new PoisonPowder().name], [29, new RazorLeaf().name], [36, new Growth().name], [44, new SleepPowder().name], [53, new SolarBeam().name]],
  CHARMANDER: [[1, new Scratch().name], [1, new Growl().name], [9, new Ember().name], [15, new Rage().name], [22, new ScaryFace().name], [28, new Slash().name], [35, new Flamethrower().name], [44, new FireSpin().name]],
  CHARMELEON: [[1, new Scratch().name], [1, new Growl().name], [1, new Ember().name], [1, new Rage().name], [20, new ScaryFace().name], [28, new Slash().name], [35, new Flamethrower().name], [44, new FireSpin().name]],
  CHARIZARD: [[1, new Scratch().name], [1, new Growl().name], [1, new Ember().name], [1, new Rage().name], [1, new ScaryFace().name], [36, new Slash().name], [46, new Flamethrower().name], [55, new FireSpin().name]],
  SQUIRTLE: [[1, new Tackle().name], [1, new TailWhip().name], [7, new Bubble().name], [16, new WaterGun().name], [20, new Bite().name], [31, new RapidSpin().name], [36, new Protect().name], [47, new SkullBash().name]],
  WARTORTLE: [[1, new Tackle().name], [1, new TailWhip().name], [1, new Bubble().name], [16, new WaterGun().name], [20, new Bite().name], [31, new RapidSpin().name], [36, new Protect().name], [47, new SkullBash().name]],
  BLASTOISE: [[1, new Tackle().name], [1, new TailWhip().name], [1, new Bubble().name], [1, new WaterGun().name], [1, new Bite().name], [1, new RapidSpin().name], [1, new Protect().name], [1, new SkullBash().name], [52, new HydroPump().name]],
  CATERPIE: [[1, new Tackle().name], [1, new StringShot().name]],
  METAPOD: [[1, new Harden().name]],
  BUTTERFREE: [[1, new Confusion().name], [12, new PoisonPowder().name], [15, new StunSpore().name], [16, new SleepPowder().name], [19, new Supersonic().name], [26, new Whirlwind().name], [32, new Psybeam().name], [36, new SilverWind().name]],
  WEEDLE: [[1, new PoisonSting().name], [1, new StringShot().name]],
  KAKUNA: [[1, new Harden().name]],
  BEEDRILL: [[1, new FuryAttack().name], [20, new Twineedle().name], [35, new PinMissile().name], [40, new Agility().name]],
  PIDGEY: [[1, new Tackle().name], [1, new SandAttack().name], [9, new Gust().name], [15, new QuickAttack().name], [22, new Whirlwind().name], [29, new WingAttack().name], [36, new Agility().name], [43, new MirrorMove().name]],
  PIDGEOTTO: [[1, new Tackle().name], [1, new SandAttack().name], [1, new Gust().name], [9, new QuickAttack().name], [22, new Whirlwind().name], [29, new WingAttack().name], [36, new Agility().name], [43, new MirrorMove().name]],
  PIDGEOT: [[1, new Tackle().name], [1, new SandAttack().name], [1, new Gust().name], [1, new QuickAttack().name], [1, new Whirlwind().name], [1, new WingAttack().name], [40, new Agility().name], [48, new MirrorMove().name]],
  RATTATA: [[1, new Tackle().name], [1, new TailWhip().name], [4, new QuickAttack().name], [9, new HyperFang().name], [14, new FocusEnergy().name], [23, new SuperFang().name], [34, new ScaryFace().name], [45, new Screech().name]],
  RATICATE: [[1, new Tackle().name], [1, new TailWhip().name], [1, new QuickAttack().name], [1, new HyperFang().name], [1, new FocusEnergy().name], [23, new SuperFang().name], [27, new ScaryFace().name], [38, new Screech().name], [49, new HyperBeam().name]],
  SPEAROW: [[1, new Peck().name], [1, new Growl().name], [9, new Leer().name], [15, new FuryAttack().name], [22, new MirrorMove().name], [29, new DrillPeck().name], [36, new Agility().name]],
  FEAROW: [[1, new Peck().name], [1, new Growl().name], [1, new Leer().name], [1, new FuryAttack().name], [25, new MirrorMove().name], [34, new DrillPeck().name], [43, new Agility().name]],
  EKANS: [[1, new Wrap().name], [1, new Leer().name], [9, new PoisonSting().name], [15, new Bite().name], [23, new Glare().name], [30, new Screech().name], [38, new Acid().name]],
  ARBOK: [[1, new Wrap().name], [1, new Leer().name], [1, new PoisonSting().name], [1, new Bite().name], [22, new Glare().name], [27, new Screech().name], [36, new Acid().name], [40, new Earthquake().name]],
  PIKACHU: [[1, new ThunderShock().name], [1, new Growl().name], [6, new TailWhip().name], [8, new ThunderWave().name], [11, new QuickAttack().name], [15, new DoubleTeam().name], [20, new Slam().name], [26, new Thunderbolt().name], [33, new Agility().name], [41, new Thunder().name], [50, new LightScreen().name]],
  RAICHU: [[1, new ThunderShock().name], [1, new TailWhip().name], [1, new ThunderWave().name], [1, new QuickAttack().name], [1, new DoubleTeam().name], [1, new Slam().name], [1, new Thunderbolt().name], [1, new Agility().name], [1, new Thunder().name], [1, new LightScreen().name]],
  SANDSHREW: [[1, new Scratch().name], [1, new DefenseCurl().name], [11, new SandAttack().name], [17, new PoisonSting().name], [23, new Slash().name], [31, new Swift().name], [38, new FurySwipes().name], [45, new SandTomb().name]],
  SANDSLASH: [[1, new Scratch().name], [1, new DefenseCurl().name], [1, new SandAttack().name], [1, new PoisonSting().name], [27, new Slash().name], [36, new Swift().name], [43, new FurySwipes().name], [52, new SandTomb().name]],
  NIDORAN_F: [[1, new Growl().name], [1, new Tackle().name], [8, new TailWhip().name], [14, new Scratch().name], [23, new DoubleKick().name], [32, new PoisonSting().name], [41, new Bite().name]],
  NIDORINA: [[1, new Growl().name], [1, new Tackle().name], [1, new TailWhip().name], [1, new Scratch().name], [23, new DoubleKick().name], [32, new PoisonSting().name], [41, new Bite().name]],
  NIDOQUEEN: [[1, new Tackle().name], [1, new Scratch().name], [1, new DoubleKick().name], [1, new PoisonSting().name], [1, new Bite().name], [43, new BodySlam().name]],
  NIDORAN_M: [[1, new Leer().name], [1, new Tackle().name], [8, new FocusEnergy().name], [14, new HornAttack().name], [23, new DoubleKick().name], [32, new PoisonSting().name], [41, new Leer().name]],
  NIDORINO: [[1, new Leer().name], [1, new Tackle().name], [1, new FocusEnergy().name], [1, new HornAttack().name], [23, new DoubleKick().name], [32, new PoisonSting().name], [41, new Leer().name]],
  NIDOKING: [[1, new Tackle().name], [1, new HornAttack().name], [1, new DoubleKick().name], [1, new PoisonSting().name], [1, new Leer().name], [43, new Thrash().name]],
  CLEFAIRY: [[1, new Pound().name], [1, new Growl().name], [5, new Encore().name], [9, new Sing().name], [13, new DoubleSlap().name], [17, new Minimize().name], [21, new Metronome().name], [25, new DefenseCurl().name], [29, new SoftBoiled().name], [33, new BodySlam().name], [37, new DoubleEdge().name]],
  CLEFABLE: [[1, new Pound().name], [1, new Growl().name], [1, new Encore().name], [1, new Sing().name], [1, new DoubleSlap().name], [1, new Minimize().name], [1, new Metronome().name], [1, new DefenseCurl().name], [1, new SoftBoiled().name], [33, new BodySlam().name], [37, new DoubleEdge().name], [44, new HyperBeam().name]],
  VULPIX: [[1, new Ember().name], [1, new TailWhip().name], [7, new Roar().name], [13, new QuickAttack().name], [19, new ConfuseRay().name], [25, new FireSpin().name], [31, new Flamethrower().name]],
  NINETALES: [[1, new Ember().name], [1, new TailWhip().name], [1, new Roar().name], [1, new QuickAttack().name], [1, new ConfuseRay().name], [1, new FireSpin().name], [1, new Flamethrower().name]],
  JIGGLYPUFF: [[1, new Sing().name], [1, new DefenseCurl().name], [4, new Pound().name], [9, new Disable().name], [14, new Rollout().name], [19, new DoubleSlap().name], [24, new Rest().name], [29, new BodySlam().name], [34, new DoubleEdge().name], [39, new Mimic().name]],
  WIGGLYTUFF: [[1, new Sing().name], [1, new DefenseCurl().name], [1, new Pound().name], [1, new Disable().name], [1, new Rollout().name], [1, new DoubleSlap().name], [1, new Rest().name], [1, new BodySlam().name], [1, new DoubleEdge().name], [1, new Mimic().name], [44, new HyperBeam().name]],
  ZUBAT: [[1, new LeechLife().name], [1, new Supersonic().name], [9, new Astonish().name], [15, new Bite().name], [21, new WingAttack().name], [28, new ConfuseRay().name], [35, new AirCutter().name], [42, new MeanLook().name], [50, new Haze().name]],
  GOLBAT: [[1, new LeechLife().name], [1, new Supersonic().name], [1, new Astonish().name], [1, new Bite().name], [1, new WingAttack().name], [1, new ConfuseRay().name], [1, new AirCutter().name], [1, new MeanLook().name], [54, new Haze().name]],
  ODDISH: [[1, new Absorb().name], [1, new SweetScent().name], [7, new Acid().name], [13, new PoisonPowder().name], [15, new StunSpore().name], [17, new SleepPowder().name], [21, new MegaDrain().name], [27, new LuckyChant().name], [33, new NaturalGift().name], [39, new Moonlight().name], [45, new PetalDance().name]],
  GLOOM: [[1, new Absorb().name], [1, new SweetScent().name], [1, new Acid().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [1, new SleepPowder().name], [1, new MegaDrain().name], [33, new Moonlight().name], [39, new PetalDance().name]],
  VILEPLUME: [[1, new Absorb().name], [1, new SweetScent().name], [1, new Acid().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [1, new SleepPowder().name], [1, new MegaDrain().name], [1, new PetalDance().name]],
  PARAS: [[1, new Scratch().name], [1, new StunSpore().name], [7, new LeechLife().name], [17, new PoisonPowder().name], [22, new Slash().name], [27, new Growth().name], [32, new GigaDrain().name], [39, new Spore().name]],
  PARASECT: [[1, new Scratch().name], [1, new StunSpore().name], [1, new LeechLife().name], [1, new PoisonPowder().name], [22, new Slash().name], [27, new Growth().name], [34, new GigaDrain().name], [40, new Spore().name]],
  VENONAT: [[1, new Tackle().name], [1, new Disable().name], [1, new Foresight().name], [9, new Supersonic().name], [13, new Confusion().name], [17, new PoisonPowder().name], [21, new LeechLife().name], [25, new StunSpore().name], [29, new Psybeam().name], [33, new SleepPowder().name], [37, new SignalBeam().name], [41, new ZenHeadbutt().name]],
  VENOMOTH: [[1, new Tackle().name], [1, new Disable().name], [1, new Foresight().name], [1, new Supersonic().name], [1, new Confusion().name], [1, new PoisonPowder().name], [1, new LeechLife().name], [1, new StunSpore().name], [31, new Psybeam().name], [35, new SleepPowder().name]],
  DIGLETT: [[1, new Scratch().name], [1, new Growl().name], [5, new Astonish().name], [9, new MudSlap().name], [17, new Magnitude().name], [25, new Dig().name], [33, new FeintAttack().name], [41, new SandTomb().name], [49, new Earthquake().name], [57, new Fissure().name]],
  DUGTRIO: [[1, new Scratch().name], [1, new Growl().name], [1, new Astonish().name], [1, new MudSlap().name], [1, new Magnitude().name], [25, new Dig().name], [33, new FeintAttack().name], [41, new SandTomb().name], [49, new Earthquake().name], [57, new Fissure().name]],
  MEOWTH: [[1, new Scratch().name], [1, new Growl().name], [7, new TailWhip().name], [13, new SandAttack().name], [19, new FurySwipes().name], [25, new Screech().name], [31, new Slash().name], [37, new PayDay().name], [43, new Bite().name]],
  PERSIAN: [[1, new Scratch().name], [1, new Growl().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new FurySwipes().name], [1, new Screech().name], [31, new Slash().name], [37, new PayDay().name], [43, new Bite().name], [51, new HyperBeam().name]],
  PSYDUCK: [[1, new WaterSport().name], [1, new Scratch().name], [1, new TailWhip().name], [5, new WaterGun().name], [11, new Disable().name], [16, new Confusion().name], [21, new WaterPulse().name], [27, new FurySwipes().name], [33, new Screech().name], [40, new PsychUp().name], [45, new Amnesia().name], [52, new Psychic().name]],
  GOLDUCK: [[1, new WaterSport().name], [1, new Scratch().name], [1, new TailWhip().name], [1, new WaterGun().name], [1, new Disable().name], [1, new Confusion().name], [1, new WaterPulse().name], [28, new FurySwipes().name], [34, new Screech().name], [41, new PsychUp().name], [46, new Amnesia().name], [53, new Psychic().name]],
  MANKEY: [[1, new Scratch().name], [1, new Leer().name], [1, new FocusEnergy().name], [7, new FurySwipes().name], [15, new KarateChop().name], [21, new SeismicToss().name], [27, new Screech().name], [33, new CrossChop().name], [40, new Swagger().name], [45, new Thrash().name]],
  PRIMEAPE: [[1, new Scratch().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new FurySwipes().name], [1, new KarateChop().name], [1, new SeismicToss().name], [1, new Screech().name], [33, new CrossChop().name], [40, new Swagger().name], [45, new Thrash().name], [60, new HyperBeam().name]],
  GROWLITHE: [[1, new Bite().name], [1, new Roar().name], [7, new Ember().name], [13, new Leer().name], [19, new TakeDown().name], [25, new FlameWheel().name], [31, new Agility().name], [39, new Flamethrower().name], [50, new FireBlast().name]],
  ARCANINE: [[1, new Bite().name], [1, new Roar().name], [1, new Ember().name], [1, new Leer().name], [1, new TakeDown().name], [1, new FlameWheel().name], [1, new Agility().name], [1, new Flamethrower().name], [1, new FireBlast().name]],
  POLIWAG: [[1, new WaterSport().name], [1, new WaterGun().name], [7, new Hypnosis().name], [16, new BubbleBeam().name], [19, new DoubleSlap().name], [24, new RainDance().name], [31, new BodySlam().name], [39, new Amnesia().name], [48, new HydroPump().name]],
  POLIWHIRL: [[1, new WaterSport().name], [1, new WaterGun().name], [1, new Hypnosis().name], [1, new BubbleBeam().name], [1, new DoubleSlap().name], [1, new RainDance().name], [33, new BodySlam().name], [41, new Amnesia().name], [52, new HydroPump().name]],
  POLIWRATH: [[1, new WaterSport().name], [1, new WaterGun().name], [1, new Hypnosis().name], [1, new BubbleBeam().name], [1, new DoubleSlap().name], [1, new RainDance().name], [1, new BodySlam().name], [1, new Amnesia().name], [1, new HydroPump().name]],
  ABRA: [[1, new Teleport().name]],
  KADABRA: [[1, new Teleport().name], [16, new Confusion().name], [20, new Disable().name], [27, new Psybeam().name], [31, new Recover().name], [38, new Psychic().name], [42, new Reflect().name], [48, new Trick().name]],
  ALAKAZAM: [[1, new Teleport().name], [1, new Confusion().name], [1, new Disable().name], [1, new Psybeam().name], [1, new Recover().name], [1, new Psychic().name], [1, new Reflect().name], [1, new Trick().name]],
  MACHOP: [[1, new LowKick().name], [1, new Leer().name], [7, new FocusEnergy().name], [13, new KarateChop().name], [19, new SeismicToss().name], [25, new Foresight().name], [31, new Revenge().name], [37, new VitalThrow().name], [43, new Submission().name], [49, new CrossChop().name], [55, new ScaryFace().name], [61, new DynamicPunch().name]],
  MACHOKE: [[1, new LowKick().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new KarateChop().name], [1, new SeismicToss().name], [1, new Foresight().name], [28, new Revenge().name], [34, new VitalThrow().name], [40, new Submission().name], [46, new CrossChop().name], [52, new ScaryFace().name], [58, new DynamicPunch().name]],
  MACHAMP: [[1, new LowKick().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new KarateChop().name], [1, new SeismicToss().name], [1, new Foresight().name], [1, new Revenge().name], [1, new VitalThrow().name], [1, new Submission().name], [1, new CrossChop().name], [1, new ScaryFace().name], [1, new DynamicPunch().name]],
  BELLSPROUT: [[1, new VineWhip().name], [1, new Growth().name], [7, new Wrap().name], [13, new SleepPowder().name], [15, new PoisonPowder().name], [21, new StunSpore().name], [26, new Acid().name], [33, new KnockOff().name], [39, new SweetScent().name], [45, new RazorLeaf().name], [51, new Slam().name]],
  WEEPINBELL: [[1, new VineWhip().name], [1, new Growth().name], [1, new Wrap().name], [1, new SleepPowder().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [29, new Acid().name], [35, new KnockOff().name], [41, new SweetScent().name], [47, new RazorLeaf().name], [53, new Slam().name]],
  VICTREEBEL: [[1, new VineWhip().name], [1, new Growth().name], [1, new Wrap().name], [1, new SleepPowder().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [1, new Acid().name], [1, new KnockOff().name], [1, new SweetScent().name], [1, new RazorLeaf().name], [1, new Slam().name]],
  TENTACOOL: [[1, new PoisonSting().name], [1, new Supersonic().name], [7, new Constrict().name], [13, new Acid().name], [19, new ToxicSpikes().name], [25, new WaterPulse().name], [30, new Wrap().name], [35, new BubbleBeam().name], [39, new Barrier().name], [44, new Screech().name], [48, new HydroPump().name], [54, new SludgeBomb().name]],
  TENTACRUEL: [[1, new PoisonSting().name], [1, new Supersonic().name], [1, new Constrict().name], [1, new Acid().name], [1, new ToxicSpikes().name], [1, new WaterPulse().name], [1, new Wrap().name], [30, new BubbleBeam().name], [35, new Barrier().name], [40, new Screech().name], [47, new HydroPump().name], [56, new SludgeBomb().name]],
  GEODUDE: [[1, new Tackle().name], [11, new DefenseCurl().name], [16, new RockThrow().name], [21, new SelfDestruct().name], [26, new Harden().name], [31, new Earthquake().name], [36, new Explosion().name]],
  GRAVELER: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new RockThrow().name], [1, new SelfDestruct().name], [1, new Harden().name], [29, new Earthquake().name], [36, new Explosion().name]],
  GOLEM: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new RockThrow().name], [1, new SelfDestruct().name], [1, new Harden().name], [1, new Earthquake().name], [1, new Explosion().name]],
  PONYTA: [[1, new Ember().name], [30, new TailWhip().name], [32, new Stomp().name], [35, new Growl().name], [39, new FireSpin().name], [43, new TakeDown().name], [48, new Agility().name], [55, new Flamethrower().name]],
  RAPIDASH: [[1, new Ember().name], [1, new TailWhip().name], [1, new Stomp().name], [1, new Growl().name], [1, new FireSpin().name], [1, new TakeDown().name], [1, new Agility().name], [1, new Flamethrower().name]],
  SLOWPOKE: [[1, new Tackle().name], [18, new Growl().name], [22, new WaterGun().name], [27, new Disable().name], [33, new Headbutt().name], [37, new Amnesia().name], [40, new Psychic().name], [45, new Surf().name]],
  SLOWBRO: [[1, new Tackle().name], [1, new Growl().name], [1, new WaterGun().name], [1, new Disable().name], [1, new Headbutt().name], [1, new Amnesia().name], [1, new Psychic().name], [1, new Surf().name]],
  MAGNEMITE: [[1, new Tackle().name], [21, new SonicBoom().name], [25, new ThunderShock().name], [29, new Supersonic().name], [35, new ThunderWave().name], [41, new Swift().name], [51, new Screech().name]],
  MAGNETON: [[1, new Tackle().name], [1, new SonicBoom().name], [1, new ThunderShock().name], [1, new Supersonic().name], [1, new ThunderWave().name], [1, new Swift().name], [1, new Screech().name]],
  FARFETCHD: [[1, new Peck().name], [1, new SandAttack().name], [9, new Leer().name], [15, new FuryAttack().name], [23, new MirrorMove().name], [28, new Slash().name], [33, new SwordsDance().name], [45, new Agility().name]],
  DODUO: [[1, new Peck().name], [20, new Growl().name], [24, new FuryAttack().name], [30, new DrillPeck().name], [36, new Rage().name], [40, new TriAttack().name], [45, new Agility().name]],
  DODRIO: [[1, new Peck().name], [1, new Growl().name], [1, new FuryAttack().name], [1, new DrillPeck().name], [1, new Rage().name], [1, new TriAttack().name], [1, new Agility().name]],
  SEEL: [[1, new Headbutt().name], [30, new Growl().name], [35, new AuroraBeam().name], [40, new Rest().name], [44, new TakeDown().name], [50, new IceBeam().name]],
  DEWGONG: [[1, new Headbutt().name], [1, new Growl().name], [1, new AuroraBeam().name], [1, new Rest().name], [1, new TakeDown().name], [1, new IceBeam().name]],
  GRIMER: [[1, new Pound().name], [1, new Disable().name], [30, new Harden().name], [33, new Minimize().name], [39, new Sludge().name], [45, new Screech().name], [50, new AcidArmor().name], [55, new SludgeBomb().name]],
  MUK: [[1, new Pound().name], [1, new Disable().name], [1, new Harden().name], [1, new Minimize().name], [1, new Sludge().name], [1, new Screech().name], [1, new AcidArmor().name], [1, new SludgeBomb().name]],
  SHELLDER: [[1, new Tackle().name], [1, new Withdraw().name], [18, new Supersonic().name], [23, new Clamp().name], [30, new AuroraBeam().name], [39, new Leer().name], [50, new IceBeam().name]],
  CLOYSTER: [[1, new Tackle().name], [1, new Withdraw().name], [1, new Supersonic().name], [1, new Clamp().name], [1, new AuroraBeam().name], [1, new Leer().name], [1, new IceBeam().name]],
  GASTLY: [[1, new Lick().name], [1, new Spite().name], [27, new NightShade().name], [35, new Hypnosis().name], [42, new MeanLook().name], [50, new ConfuseRay().name], [54, new DreamEater().name]],
  HAUNTER: [[1, new Lick().name], [1, new Spite().name], [1, new NightShade().name], [1, new Hypnosis().name], [1, new MeanLook().name], [1, new ConfuseRay().name], [1, new DreamEater().name]],
  GENGAR: [[1, new Lick().name], [1, new Spite().name], [1, new NightShade().name], [1, new Hypnosis().name], [1, new MeanLook().name], [1, new ConfuseRay().name], [1, new DreamEater().name]],
  ONIX: [[1, new Tackle().name], [1, new Screech().name], [15, new Bind().name], [19, new RockThrow().name], [25, new Rage().name], [33, new Slam().name], [43, new IronTail().name], [56, new Harden().name]],
  DROWZEE: [[1, new Pound().name], [1, new Hypnosis().name], [12, new Disable().name], [17, new Confusion().name], [24, new Headbutt().name], [29, new PoisonGas().name], [32, new Psychic().name], [37, new Meditate().name], [42, new PsychUp().name]],
  HYPNO: [[1, new Pound().name], [1, new Hypnosis().name], [1, new Disable().name], [1, new Confusion().name], [1, new Headbutt().name], [1, new PoisonGas().name], [1, new Psychic().name], [1, new Meditate().name], [1, new PsychUp().name]],
  KRABBY: [[1, new Bubble().name], [1, new Leer().name], [20, new ViceGrip().name], [25, new Harden().name], [30, new Stomp().name], [35, new Crabhammer().name], [40, new Guillotine().name]],
  KINGLER: [[1, new Bubble().name], [1, new Leer().name], [1, new ViceGrip().name], [1, new Harden().name], [1, new Stomp().name], [1, new Crabhammer().name], [1, new Guillotine().name]],
  VOLTORB: [[1, new Tackle().name], [17, new SonicBoom().name], [22, new SelfDestruct().name], [29, new LightScreen().name], [36, new Swift().name], [40, new Screech().name], [46, new Explosion().name], [53, new MirrorCoat().name]],
  ELECTRODE: [[1, new Tackle().name], [1, new SonicBoom().name], [1, new SelfDestruct().name], [1, new LightScreen().name], [1, new Swift().name], [1, new Screech().name], [1, new Explosion().name], [1, new MirrorCoat().name]],
  EXEGGCUTE: [[1, new Barrage().name], [1, new Hypnosis().name], [25, new Reflect().name], [28, new LeechSeed().name], [32, new StunSpore().name], [37, new Psybeam().name], [42, new SleepPowder().name], [48, new SolarBeam().name]],
  EXEGGUTOR: [[1, new Barrage().name], [1, new Hypnosis().name], [1, new Reflect().name], [1, new LeechSeed().name], [1, new StunSpore().name], [1, new Psybeam().name], [1, new SleepPowder().name], [1, new SolarBeam().name]],
  CUBONE: [[1, new Growl().name], [1, new BoneClub().name], [25, new Headbutt().name], [31, new Leer().name], [38, new FocusEnergy().name], [43, new Thrash().name], [46, new Bonemerang().name], [50, new Rage().name]],
  MAROWAK: [[1, new Growl().name], [1, new BoneClub().name], [1, new Headbutt().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new Thrash().name], [1, new Bonemerang().name], [1, new Rage().name]],
  HITMONLEE: [[1, new DoubleKick().name], [33, new RollingKick().name], [38, new JumpKick().name], [43, new FocusEnergy().name], [48, new HighJumpKick().name], [53, new MegaKick().name], [58, new Counter().name]],
  HITMONCHAN: [[1, new CometPunch().name], [33, new FirePunch().name], [38, new IcePunch().name], [43, new ThunderPunch().name], [48, new MegaPunch().name], [53, new Counter().name]],
  LICKITUNG: [[1, new Lick().name], [1, new Growl().name], [7, new Supersonic().name], [13, new Disable().name], [25, new Slam().name], [31, new Rollout().name], [37, new Screech().name], [43, new DefenseCurl().name], [51, new Stomp().name], [59, new BodySlam().name]],
  KOFFING: [[1, new Tackle().name], [1, new Smog().name], [37, new Sludge().name], [40, new Smokescreen().name], [45, new SelfDestruct().name], [48, new Haze().name], [53, new SludgeBomb().name]],
  WEEZING: [[1, new Tackle().name], [1, new Smog().name], [1, new Sludge().name], [1, new Smokescreen().name], [1, new SelfDestruct().name], [1, new Haze().name], [1, new SludgeBomb().name]],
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
  MR_MIME: [[1, new Confusion().name], [1, new Barrier().name], [23, new DoubleSlap().name], [27, new Meditate().name], [33, new Mimic().name], [39, new Encore().name], [45, new PsychUp().name], [51, new FutureSight().name], [57, new Substitute().name]],
  SCYTHER: [[1, new QuickAttack().name], [17, new Leer().name], [20, new FocusEnergy().name], [24, new DoubleTeam().name], [29, new Slash().name], [33, new SwordsDance().name], [38, new Agility().name], [45, new WingAttack().name], [53, new SteelWing().name], [58, new FuryCutter().name]],
  JYNX: [[1, new Pound().name], [1, new Lick().name], [18, new DoubleSlap().name], [23, new IcePunch().name], [31, new MeanLook().name], [39, new LovelyKiss().name], [44, new Thrash().name], [58, new Blizzard().name]],
  ELECTABUZZ: [[1, new QuickAttack().name], [1, new ThunderShock().name], [34, new ThunderPunch().name], [37, new Leer().name], [42, new Thunderbolt().name], [49, new Screech().name], [54, new Thunder().name]],
  MAGMAR: [[1, new Ember().name], [36, new Leer().name], [39, new Smog().name], [43, new Smokescreen().name], [48, new FirePunch().name], [52, new ConfuseRay().name], [55, new FireBlast().name]],
  PINSIR: [[1, new ViceGrip().name], [25, new SeismicToss().name], [30, new FocusEnergy().name], [36, new Slash().name], [43, new SwordsDance().name], [48, new HyperBeam().name]],
  TAUROS: [[1, new Tackle().name], [21, new Stomp().name], [28, new TailWhip().name], [35, new Leer().name], [44, new Rage().name], [51, new TakeDown().name], [58, new Thrash().name]],
  MAGIKARP: [[1, new Splash().name], [15, new Tackle().name], [30, new Flail().name]],
  GYARADOS: [[1, new Tackle().name], [20, new DragonRage().name], [25, new Leer().name], [32, new HydroPump().name], [41, new HyperBeam().name], [52, new Blizzard().name]],
  LAPRAS: [[1, new WaterGun().name], [1, new Growl().name], [9, new Sing().name], [16, new Mist().name], [20, new BodySlam().name], [26, new PerishSong().name], [32, new ConfuseRay().name], [38, new IceBeam().name], [44, new Amnesia().name], [50, new Blizzard().name]],
  DITTO: [[1, new Transform().name]],
  EEVEE: [[1, new Tackle().name], [1, new TailWhip().name], [27, new SandAttack().name], [31, new Growl().name], [37, new QuickAttack().name], [45, new Bite().name]],
  VAPOREON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Bite().name], [1, new AcidArmor().name], [1, new WaterGun().name], [42, new Haze().name], [48, new Mist().name], [54, new HydroPump().name]],
  JOLTEON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Bite().name], [1, new DoubleKick().name], [1, new ThunderShock().name], [42, new PinMissile().name], [48, new Agility().name], [54, new Thunder().name]],
  FLAREON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Bite().name], [1, new Smog().name], [1, new Ember().name], [42, new Leer().name], [48, new FireSpin().name], [54, new Flamethrower().name]],
  PORYGON: [[1, new Tackle().name], [1, new Sharpen().name], [12, new Psybeam().name], [18, new Recover().name], [25, new Agility().name], [31, new TriAttack().name], [39, new Conversion().name], [39, new Conversion2().name]],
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
  MEW: [[1, new Pound().name], [10, new Transform().name], [20, new MegaPunch().name], [30, new Metronome().name], [40, new Psychic().name]],
  CHIKORITA: [[1, new Tackle().name], [1, new Growl().name], [8, new RazorLeaf().name], [14, new PoisonPowder().name], [22, new Synthesis().name], [29, new Reflect().name], [36, new MagicalLeaf().name], [43, new Safeguard().name], [50, new SweetScent().name], [57, new LightScreen().name], [64, new BodySlam().name]],
  BAYLEEF: [[1, new Tackle().name], [1, new Growl().name], [1, new RazorLeaf().name], [1, new PoisonPowder().name], [15, new Synthesis().name], [22, new Reflect().name], [29, new MagicalLeaf().name], [36, new Safeguard().name], [43, new SweetScent().name], [50, new LightScreen().name], [57, new BodySlam().name]],
  MEGANIUM: [[1, new Tackle().name], [1, new Growl().name], [1, new RazorLeaf().name], [1, new PoisonPowder().name], [1, new Synthesis().name], [1, new Reflect().name], [1, new MagicalLeaf().name], [1, new Safeguard().name], [1, new SweetScent().name], [1, new LightScreen().name], [1, new BodySlam().name]],
  CYNDAQUIL: [[1, new Tackle().name], [1, new Leer().name], [6, new Smokescreen().name], [12, new Ember().name], [19, new QuickAttack().name], [27, new FlameWheel().name], [36, new Swift().name], [46, new Flamethrower().name], [57, new Eruption().name]],
  QUILAVA: [[1, new Tackle().name], [1, new Leer().name], [1, new Smokescreen().name], [1, new Ember().name], [1, new QuickAttack().name], [23, new FlameWheel().name], [31, new Swift().name], [39, new Flamethrower().name]],
  TYPHLOSION: [[1, new Tackle().name], [1, new Leer().name], [1, new Smokescreen().name], [1, new Ember().name], [1, new QuickAttack().name], [1, new FlameWheel().name], [1, new Swift().name], [1, new Flamethrower().name], [1, new FireBlast().name]],
  TOTODILE: [[1, new Scratch().name], [1, new Leer().name], [7, new WaterGun().name], [13, new Rage().name], [20, new Bite().name], [27, new ScaryFace().name], [35, new Slash().name], [43, new Crunch().name], [52, new HydroPump().name]],
  CROCONAW: [[1, new Scratch().name], [1, new Leer().name], [1, new WaterGun().name], [1, new Rage().name], [1, new Bite().name], [1, new ScaryFace().name], [32, new Slash().name], [43, new Crunch().name], [52, new HydroPump().name]],
  FERALIGATR: [[1, new Scratch().name], [1, new Leer().name], [1, new WaterGun().name], [1, new Rage().name], [1, new Bite().name], [1, new ScaryFace().name], [1, new Slash().name], [1, new Crunch().name], [1, new HydroPump().name]],
  SENTRET: [[1, new Tackle().name], [1, new DefenseCurl().name], [7, new QuickAttack().name], [14, new FurySwipes().name], [22, new Scratch().name], [29, new Rest().name], [37, new Amnesia().name], [45, new Slam().name]],
  FURRET: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new QuickAttack().name], [1, new FurySwipes().name], [1, new Scratch().name], [1, new Rest().name], [1, new Amnesia().name], [1, new Slam().name]],
  HOOTHOOT: [[1, new Tackle().name], [1, new Growl().name], [5, new Foresight().name], [9, new Hypnosis().name], [13, new Peck().name], [17, new Reflect().name], [21, new TakeDown().name], [29, new Confusion().name], [37, new DreamEater().name], [45, new Psychic().name]],
  NOCTOWL: [[1, new Tackle().name], [1, new Growl().name], [1, new Foresight().name], [1, new Hypnosis().name], [1, new Peck().name], [1, new Reflect().name], [25, new TakeDown().name], [33, new Confusion().name], [41, new DreamEater().name], [49, new Psychic().name]],
  LEDYBA: [[1, new Tackle().name], [1, new Supersonic().name], [9, new CometPunch().name], [19, new LightScreen().name], [29, new Reflect().name], [39, new Safeguard().name], [49, new BatonPass().name], [59, new Swift().name], [69, new Agility().name], [79, new DoubleEdge().name]],
  LEDIAN: [[1, new Tackle().name], [1, new Supersonic().name], [1, new CometPunch().name], [1, new LightScreen().name], [1, new Reflect().name], [1, new Safeguard().name], [1, new BatonPass().name], [1, new Swift().name], [1, new Agility().name], [1, new DoubleEdge().name]],
  SPINARAK: [[1, new PoisonSting().name], [1, new StringShot().name], [11, new ScaryFace().name], [21, new Constrict().name], [31, new LeechLife().name], [41, new NightShade().name], [51, new ShadowBall().name], [61, new SpiderWeb().name]],
  ARIADOS: [[1, new PoisonSting().name], [1, new StringShot().name], [1, new ScaryFace().name], [1, new Constrict().name], [1, new LeechLife().name], [1, new NightShade().name], [1, new ShadowBall().name], [1, new SpiderWeb().name]],
  CROBAT: [[1, new LeechLife().name], [1, new Supersonic().name], [1, new Astonish().name], [1, new Bite().name], [1, new WingAttack().name], [1, new ConfuseRay().name], [1, new AirCutter().name], [1, new MeanLook().name], [1, new Haze().name]],
  CHINCHOU: [[1, new Bubble().name], [1, new ThunderWave().name], [13, new WaterGun().name], [21, new Supersonic().name], [28, new ConfuseRay().name], [36, new TakeDown().name], [44, new Thunder().name], [51, new Agility().name], [58, new HydroPump().name]],
  LANTURN: [[1, new Bubble().name], [1, new ThunderWave().name], [1, new WaterGun().name], [1, new Supersonic().name], [1, new ConfuseRay().name], [1, new TakeDown().name], [1, new Thunder().name], [1, new Agility().name], [1, new HydroPump().name]],
  PICHU: [[1, new ThunderShock().name], [1, new TailWhip().name], [8, new Charm().name], [15, new SweetKiss().name]],
  CLEFFA: [[1, new Pound().name], [1, new Growl().name], [5, new Encore().name], [9, new Sing().name], [13, new DoubleSlap().name], [17, new Minimize().name], [21, new Metronome().name], [25, new DefenseCurl().name]],
  IGGLYBUFF: [[1, new Sing().name], [1, new DefenseCurl().name], [4, new Pound().name], [9, new Disable().name]],
  TOGEPI: [[1, new Growl().name], [1, new Charm().name], [20, new Metronome().name], [25, new SweetKiss().name], [30, new Safeguard().name]],
  TOGETIC: [[1, new Growl().name], [1, new Charm().name], [1, new Metronome().name], [1, new SweetKiss().name], [1, new Safeguard().name], [20, new Encore().name], [30, new Present().name]],
  NATU: [[1, new Peck().name], [1, new Leer().name], [20, new NightShade().name], [25, new Teleport().name], [30, new FutureSight().name], [35, new ConfuseRay().name], [40, new Psychic().name], [45, new DestinyBond().name]],
  XATU: [[1, new Peck().name], [1, new Leer().name], [1, new NightShade().name], [1, new Teleport().name], [1, new FutureSight().name], [1, new ConfuseRay().name], [1, new Psychic().name], [1, new DestinyBond().name]],
  MAREEP: [[1, new Tackle().name], [1, new Growl().name], [9, new ThunderShock().name], [18, new ThunderWave().name], [27, new CottonSpore().name], [36, new Thunder().name], [45, new LightScreen().name]],
  FLAAFFY: [[1, new Tackle().name], [1, new Growl().name], [1, new ThunderShock().name], [1, new ThunderWave().name], [1, new CottonSpore().name], [36, new Thunder().name], [45, new LightScreen().name]],
  AMPHAROS: [[1, new Tackle().name], [1, new Growl().name], [1, new ThunderShock().name], [1, new ThunderWave().name], [1, new CottonSpore().name], [1, new Thunder().name], [1, new LightScreen().name], [1, new IronTail().name]],
  BELLOSSOM: [[1, new Absorb().name], [1, new SweetScent().name], [1, new Acid().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [1, new SleepPowder().name], [1, new MegaDrain().name], [1, new PetalDance().name]],
  MARILL: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new TailWhip().name], [5, new WaterGun().name], [13, new Rollout().name], [19, new BubbleBeam().name], [25, new Amnesia().name], [31, new RainDance().name], [37, new BodySlam().name], [43, new HydroPump().name]],
  AZUMARILL: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new TailWhip().name], [1, new WaterGun().name], [1, new Rollout().name], [1, new BubbleBeam().name], [1, new Amnesia().name], [1, new RainDance().name], [1, new BodySlam().name], [1, new HydroPump().name]],
  SUDOWOODO: [[1, new RockThrow().name], [1, new Mimic().name], [15, new Flail().name], [19, new LowKick().name], [25, new RockSlide().name], [31, new Slam().name], [37, new Counter().name], [43, new DoubleEdge().name]],
  POLITOED: [[1, new WaterGun().name], [1, new Hypnosis().name], [1, new BubbleBeam().name], [1, new DoubleSlap().name], [1, new RainDance().name], [1, new BodySlam().name], [1, new Amnesia().name], [1, new HydroPump().name], [45, new PerishSong().name]],
  HOPPIP: [[1, new Splash().name], [1, new Synthesis().name], [14, new TailWhip().name], [19, new StunSpore().name], [24, new SleepPowder().name], [29, new LeechSeed().name], [34, new MegaDrain().name], [39, new CottonSpore().name], [44, new SweetScent().name]],
  SKIPLOOM: [[1, new Splash().name], [1, new Synthesis().name], [1, new TailWhip().name], [1, new StunSpore().name], [1, new SleepPowder().name], [1, new LeechSeed().name], [1, new MegaDrain().name], [1, new CottonSpore().name], [1, new SweetScent().name]],
  JUMPLUFF: [[1, new Splash().name], [1, new Synthesis().name], [1, new TailWhip().name], [1, new StunSpore().name], [1, new SleepPowder().name], [1, new LeechSeed().name], [1, new MegaDrain().name], [1, new CottonSpore().name], [1, new SweetScent().name], [1, new Agility().name]],
  AIPOM: [[1, new Scratch().name], [1, new TailWhip().name], [9, new SandAttack().name], [17, new Swift().name], [25, new FurySwipes().name], [33, new Screech().name], [41, new Agility().name], [49, new BatonPass().name]],
  SUNKERN: [[1, new Absorb().name], [1, new Growth().name], [21, new MegaDrain().name], [31, new LeechSeed().name], [41, new RazorLeaf().name], [51, new GigaDrain().name], [61, new Synthesis().name]],
  SUNFLORA: [[1, new Absorb().name], [1, new Growth().name], [1, new SunnyDay().name], [1, new MegaDrain().name], [1, new LeechSeed().name], [1, new RazorLeaf().name], [1, new GigaDrain().name], [1, new Synthesis().name]],
  YANMA: [[1, new Tackle().name], [1, new Foresight().name], [14, new SonicBoom().name], [17, new Detect().name], [20, new Supersonic().name], [23, new Swift().name], [26, new WingAttack().name], [29, new Screech().name]],
  WOOPER: [[1, new WaterGun().name], [1, new TailWhip().name], [15, new Slam().name], [22, new Amnesia().name], [29, new Earthquake().name], [36, new RainDance().name], [43, new Haze().name], [50, new Blizzard().name]],
  QUAGSIRE: [[1, new WaterGun().name], [1, new TailWhip().name], [1, new Slam().name], [1, new Amnesia().name], [1, new Earthquake().name], [1, new RainDance().name], [1, new Haze().name], [1, new Mist().name], [1, new Blizzard().name]],
  ESPEON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Bite().name], [1, new Confusion().name], [1, new Swift().name], [1, new Psychic().name], [55, new MorningSun().name]],
  UMBREON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Bite().name], [1, new Screech().name], [1, new FeintAttack().name], [1, new MeanLook().name], [55, new Moonlight().name]],
  MURKROW: [[1, new Peck().name], [1, new Leer().name], [13, new NightShade().name], [22, new Haze().name], [31, new WingAttack().name], [41, new MeanLook().name], [51, new FeintAttack().name]],
  SLOWKING: [[1, new Tackle().name], [1, new Growl().name], [1, new WaterGun().name], [1, new Disable().name], [1, new Headbutt().name], [1, new Amnesia().name], [1, new Psychic().name], [1, new Surf().name], [45, new NastyPlot().name]],
  MISDREAVUS: [[1, new Growl().name], [1, new Psywave().name], [1, new Spite().name], [10, new ConfuseRay().name], [17, new MeanLook().name], [23, new Screech().name], [32, new ShadowBall().name], [40, new PerishSong().name], [48, new DestinyBond().name]],
  UNOWN: [[1, new HiddenPower().name]],
  WOBBUFFET: [[1, new Counter().name], [1, new MirrorCoat().name], [1, new Safeguard().name], [1, new DestinyBond().name]],
  GIRAFARIG: [[1, new Tackle().name], [1, new Growl().name], [11, new Confusion().name], [17, new Stomp().name], [21, new ThunderWave().name], [28, new Agility().name], [33, new PsychUp().name], [40, new BatonPass().name], [44, new Crunch().name], [48, new Psychic().name]],
  PINECO: [[1, new Tackle().name], [1, new Protect().name], [24, new SelfDestruct().name], [31, new RapidSpin().name], [38, new Bide().name], [45, new Explosion().name], [52, new Spikes().name], [59, new TakeDown().name]],
  FORRETRESS: [[1, new Tackle().name], [1, new Protect().name], [1, new SelfDestruct().name], [1, new RapidSpin().name], [1, new Bide().name], [1, new Explosion().name], [1, new Spikes().name], [1, new TakeDown().name]],
  DUNSPARCE: [[1, new Tackle().name], [1, new DefenseCurl().name], [5, new Glare().name], [9, new Spite().name], [13, new Screech().name], [17, new TakeDown().name], [21, new MudSlap().name], [29, new AncientPower().name], [33, new BodySlam().name], [41, new Snore().name]],
  GLIGAR: [[1, new Scratch().name], [1, new SandAttack().name], [15, new Harden().name], [20, new QuickAttack().name], [27, new FuryCutter().name], [32, new FeintAttack().name], [39, new Slash().name], [46, new SwordsDance().name], [53, new Guillotine().name]],
  STEELIX: [[1, new Tackle().name], [1, new Screech().name], [1, new Bind().name], [1, new RockThrow().name], [1, new Rage().name], [1, new Slam().name], [1, new IronTail().name], [1, new Harden().name], [1, new Crunch().name]],
  SNUBBULL: [[1, new Tackle().name], [1, new ScaryFace().name], [9, new TailWhip().name], [14, new Charm().name], [19, new Bite().name], [23, new Lick().name], [29, new Headbutt().name], [33, new Roar().name], [39, new Rage().name], [43, new TakeDown().name], [49, new Crunch().name]],
  GRANBULL: [[1, new Tackle().name], [1, new ScaryFace().name], [1, new TailWhip().name], [1, new Charm().name], [1, new Bite().name], [1, new Lick().name], [1, new Headbutt().name], [1, new Roar().name], [1, new Rage().name], [1, new TakeDown().name], [1, new Crunch().name], [53, new HyperBeam().name]],
  QWILFISH: [[1, new Tackle().name], [1, new PoisonSting().name], [24, new WaterGun().name], [30, new Spikes().name], [34, new Harden().name], [40, new Minimize().name], [46, new SludgeBomb().name], [52, new TakeDown().name]],
  SCIZOR: [[1, new QuickAttack().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new DoubleTeam().name], [1, new Slash().name], [1, new SwordsDance().name], [1, new Agility().name], [1, new WingAttack().name], [1, new SteelWing().name], [1, new FuryCutter().name], [58, new MetalClaw().name]],
  SHUCKLE: [[1, new Constrict().name], [1, new Withdraw().name], [33, new Encore().name], [43, new Wrap().name], [53, new Bide().name], [63, new Safeguard().name]],
  HERACROSS: [[1, new Tackle().name], [1, new Leer().name], [7, new HornAttack().name], [13, new Endure().name], [19, new FuryAttack().name], [25, new SeismicToss().name], [31, new Counter().name], [37, new TakeDown().name], [43, new Reversal().name], [50, new Megahorn().name]],
  SNEASEL: [[1, new Scratch().name], [1, new Leer().name], [8, new QuickAttack().name], [16, new FeintAttack().name], [23, new IcyWind().name], [31, new Slash().name], [38, new BeatUp().name], [46, new MetalClaw().name], [54, new Agility().name]],
  TEDDIURSA: [[1, new Scratch().name], [1, new Leer().name], [9, new Lick().name], [15, new FurySwipes().name], [25, new FeintAttack().name], [31, new Rest().name], [39, new Slash().name], [43, new Charm().name], [51, new Thrash().name]],
  URSARING: [[1, new Scratch().name], [1, new Leer().name], [1, new Lick().name], [1, new FurySwipes().name], [1, new FeintAttack().name], [1, new Rest().name], [1, new Slash().name], [1, new Charm().name], [1, new Thrash().name]],
  SLUGMA: [[1, new Smog().name], [1, new Ember().name], [20, new RockThrow().name], [30, new Harden().name], [40, new Amnesia().name], [50, new Flamethrower().name], [60, new RockSlide().name]],
  MAGCARGO: [[1, new Smog().name], [1, new Ember().name], [1, new RockThrow().name], [1, new Harden().name], [1, new Amnesia().name], [1, new Flamethrower().name], [1, new RockSlide().name], [1, new BodySlam().name]],
  SWINUB: [[1, new Tackle().name], [1, new OdorSleuth().name], [10, new MudSlap().name], [18, new PowderSnow().name], [27, new Amnesia().name], [36, new Earthquake().name], [45, new Blizzard().name], [54, new Mist().name]],
  PILOSWINE: [[1, new Tackle().name], [1, new OdorSleuth().name], [1, new MudSlap().name], [1, new PowderSnow().name], [1, new Amnesia().name], [1, new Earthquake().name], [1, new Blizzard().name], [1, new Mist().name]],
  CORSOLA: [[1, new Tackle().name], [1, new Harden().name], [8, new Bubble().name], [14, new Recover().name], [20, new BubbleBeam().name], [24, new SpikeCannon().name], [29, new MirrorCoat().name], [35, new AncientPower().name], [42, new Amnesia().name], [49, new HydroPump().name]],
  REMORAID: [[1, new WaterGun().name], [1, new LockOn().name], [24, new Psybeam().name], [30, new AuroraBeam().name], [38, new FocusEnergy().name], [44, new IceBeam().name], [50, new Octazooka().name], [56, new HyperBeam().name]],
  OCTILLERY: [[1, new WaterGun().name], [1, new LockOn().name], [1, new Psybeam().name], [1, new AuroraBeam().name], [1, new FocusEnergy().name], [1, new IceBeam().name], [1, new Octazooka().name], [1, new HyperBeam().name]],
  DELIBIRD: [[1, new Present().name]],
  MANTINE: [[1, new Tackle().name], [1, new Bubble().name], [20, new Supersonic().name], [25, new BubbleBeam().name], [30, new WingAttack().name], [35, new Agility().name], [40, new TakeDown().name], [45, new HydroPump().name]],
  SKARMORY: [[1, new Tackle().name], [1, new Leer().name], [13, new FuryAttack().name], [19, new WingAttack().name], [27, new Agility().name], [34, new SteelWing().name], [43, new Swift().name], [52, new SandAttack().name], [61, new Slash().name]],
  HOUNDOUR: [[1, new Leer().name], [1, new Ember().name], [13, new Roar().name], [17, new Smog().name], [25, new Bite().name], [31, new Flamethrower().name], [37, new Crunch().name], [44, new FireBlast().name]],
  HOUNDOOM: [[1, new Leer().name], [1, new Ember().name], [1, new Roar().name], [1, new Smog().name], [1, new Bite().name], [1, new Flamethrower().name], [1, new Crunch().name], [1, new FireBlast().name]],
  KINGDRA: [[1, new Bubble().name], [1, new Smokescreen().name], [1, new Leer().name], [1, new WaterGun().name], [1, new Agility().name], [1, new HydroPump().name], [1, new DragonBreath().name], [1, new Swift().name]],
  PHANPY: [[1, new Tackle().name], [1, new Growl().name], [9, new DefenseCurl().name], [17, new Flail().name], [25, new TakeDown().name], [33, new Rollout().name], [42, new Slam().name], [51, new Endure().name], [60, new SkullBash().name]],
  DONPHAN: [[1, new Tackle().name], [1, new Growl().name], [1, new DefenseCurl().name], [1, new Flail().name], [1, new TakeDown().name], [1, new Rollout().name], [1, new Slam().name], [1, new Endure().name], [1, new SkullBash().name]],
  PORYGON2: [[1, new Tackle().name], [1, new Sharpen().name], [1, new Psybeam().name], [1, new Recover().name], [1, new Agility().name], [1, new TriAttack().name], [1, new Conversion().name], [1, new Conversion2().name]],
  STANTLER: [[1, new Tackle().name], [1, new Leer().name], [9, new Stomp().name], [15, new SandAttack().name], [25, new TakeDown().name], [31, new ConfuseRay().name], [39, new Attract().name], [47, new MeanLook().name], [55, new Thrash().name]],
  SMEARGLE: [[1, new Sketch().name]],
  TYROGUE: [[1, new Tackle().name], [1, new FocusEnergy().name]],
  HITMONTOP: [[1, new RollingKick().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new TripleKick().name], [1, new Detect().name], [1, new Agility().name]],
  SMOOCHUM: [[1, new Pound().name], [1, new Lick().name], [15, new SweetKiss().name], [24, new IcePunch().name], [33, new MeanLook().name], [42, new LovelyKiss().name], [51, new Psychic().name], [60, new Blizzard().name]],
  ELEKID: [[1, new QuickAttack().name], [1, new Leer().name], [9, new ThunderShock().name], [17, new ThunderWave().name], [25, new ThunderPunch().name], [33, new Screech().name], [41, new Thunderbolt().name], [49, new Thunder().name]],
  MAGBY: [[1, new Ember().name], [1, new Leer().name], [9, new Smokescreen().name], [17, new Smog().name], [25, new FirePunch().name], [33, new ConfuseRay().name], [41, new Flamethrower().name], [49, new FireBlast().name]],
  MILTANK: [[1, new Tackle().name], [1, new Growl().name], [4, new DefenseCurl().name], [7, new Stomp().name], [13, new MilkDrink().name], [18, new Rollout().name], [23, new BodySlam().name], [30, new ThunderWave().name], [39, new Attract().name], [48, new HealBell().name]],
  BLISSEY: [[1, new Pound().name], [1, new Growl().name], [1, new TailWhip().name], [1, new Sing().name], [1, new EggBomb().name], [1, new DoubleSlap().name], [1, new Minimize().name], [1, new DefenseCurl().name], [1, new LightScreen().name], [1, new DoubleEdge().name], [1, new SoftBoiled().name], [55, new HealBell().name]],
  RAIKOU: [[1, new Tackle().name], [1, new Leer().name], [11, new ThunderShock().name], [21, new Roar().name], [31, new Spark().name], [41, new Reflect().name], [51, new Crunch().name], [61, new Thunder().name]],
  ENTEI: [[1, new Tackle().name], [1, new Leer().name], [11, new Ember().name], [21, new Roar().name], [31, new FireSpin().name], [41, new Stomp().name], [51, new Flamethrower().name], [61, new Swagger().name], [71, new FireBlast().name]],
  SUICUNE: [[1, new Tackle().name], [1, new Leer().name], [11, new WaterGun().name], [21, new Roar().name], [31, new Gust().name], [41, new AuroraBeam().name], [51, new RainDance().name], [61, new HydroPump().name], [71, new Blizzard().name]],
  LARVITAR: [[1, new Bite().name], [1, new Leer().name], [8, new Sandstorm().name], [15, new Screech().name], [22, new RockSlide().name], [29, new Thrash().name], [36, new ScaryFace().name], [43, new Crunch().name], [50, new Earthquake().name], [57, new HyperBeam().name]],
  PUPITAR: [[1, new Bite().name], [1, new Leer().name], [1, new Sandstorm().name], [1, new Screech().name], [1, new RockSlide().name], [1, new Thrash().name], [1, new ScaryFace().name], [1, new Crunch().name], [1, new Earthquake().name], [1, new HyperBeam().name]],
  TYRANITAR: [[1, new Bite().name], [1, new Leer().name], [1, new Sandstorm().name], [1, new Screech().name], [1, new RockSlide().name], [1, new Thrash().name], [1, new ScaryFace().name], [1, new Crunch().name], [1, new Earthquake().name], [1, new HyperBeam().name], [61, new HyperBeam().name]],
  LUGIA: [[1, new Whirlpool().name], [1, new WaterGun().name], [1, new Gust().name], [9, new Recover().name], [15, new WingAttack().name], [22, new AncientPower().name], [29, new Safeguard().name], [36, new HydroPump().name], [43, new RainDance().name], [50, new Aeroblast().name]],
  HO_OH: [[1, new Whirlwind().name], [1, new Gust().name], [1, new Leer().name], [9, new Recover().name], [15, new FireBlast().name], [22, new AncientPower().name], [29, new Safeguard().name], [36, new SunnyDay().name], [43, new SacredFire().name], [50, new Present().name]],
  CELEBI: [[1, new LeechSeed().name], [1, new Confusion().name], [1, new Recover().name], [1, new HealBell().name], [10, new Safeguard().name], [20, new AncientPower().name], [30, new FutureSight().name], [40, new BatonPass().name], [50, new PerishSong().name], [60, new Synthesis().name]]
};
