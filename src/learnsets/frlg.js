/**
 * FireRed / LeafGreen level-up learnsets, keyed by uppercase species name.
 * Each entry is [level, moveName] where moveName is the authoritative name
 * string obtained from the move class.
 */
import Absorb from '../moves/moves/absorb.js';
import Acid from '../moves/moves/acid.js';
import AcidArmor from '../moves/moves/acid-armor.js';
import Agility from '../moves/moves/agility.js';
import AirCutter from '../moves/moves/air-cutter.js';
import AirSlash from '../moves/moves/air-slash.js';
import Amnesia from '../moves/moves/amnesia.js';
import AncientPower from '../moves/moves/ancient-power.js';
import AquaJet from '../moves/moves/aqua-jet.js';
import AquaTail from '../moves/moves/aqua-tail.js';
import Aromatherapy from '../moves/moves/aromatherapy.js';
import Astonish from '../moves/moves/astonish.js';
import AuroraBeam from '../moves/moves/aurora-beam.js';
import Barrier from '../moves/moves/barrier.js';
import BatonPass from '../moves/moves/baton-pass.js';
import BellyDrum from '../moves/moves/belly-drum.js';
import Bide from '../moves/moves/bide.js';
import Bind from '../moves/moves/bind.js';
import Bite from '../moves/moves/bite.js';
import Blizzard from '../moves/moves/blizzard.js';
import Block from '../moves/moves/block.js';
import BodySlam from '../moves/moves/body-slam.js';
import BoneClub from '../moves/moves/bone-club.js';
import Bonemerang from '../moves/moves/bonemerang.js';
import BoneRush from '../moves/moves/bone-rush.js';
import Bounce from '../moves/moves/bounce.js';
import Bubble from '../moves/moves/bubble.js';
import BubbleBeam from '../moves/moves/bubble-beam.js';
import BulletPunch from '../moves/moves/bullet-punch.js';
import BulletSeed from '../moves/moves/bullet-seed.js';
import Camouflage from '../moves/moves/camouflage.js';
import Charge from '../moves/moves/charge.js';
import Clamp from '../moves/moves/clamp.js';
import CloseCombat from '../moves/moves/close-combat.js';
import CometPunch from '../moves/moves/comet-punch.js';
import ConfuseRay from '../moves/moves/confuse-ray.js';
import Confusion from '../moves/moves/confusion.js';
import Constrict from '../moves/moves/constrict.js';
import Conversion from '../moves/moves/conversion.js';
import CosmicPower from '../moves/moves/cosmic-power.js';
import Counter from '../moves/moves/counter.js';
import Crabhammer from '../moves/moves/crabhammer.js';
import CrossChop from '../moves/moves/cross-chop.js';
import Crunch from '../moves/moves/crunch.js';
import Curse from '../moves/moves/curse.js';
import Cut from '../moves/moves/cut.js';
import DefenseCurl from '../moves/moves/defense-curl.js';
import DestinyBond from '../moves/moves/destiny-bond.js';
import Detect from '../moves/moves/detect.js';
import Dig from '../moves/moves/dig.js';
import Disable from '../moves/moves/disable.js';
import DizzyPunch from '../moves/moves/dizzy-punch.js';
import DoubleEdge from '../moves/moves/double-edge.js';
import DoubleHit from '../moves/moves/double-hit.js';
import DoubleKick from '../moves/moves/double-kick.js';
import DoubleSlap from '../moves/moves/double-slap.js';
import DoubleTeam from '../moves/moves/double-team.js';
import DragonClaw from '../moves/moves/dragon-claw.js';
import DragonDance from '../moves/moves/dragon-dance.js';
import DragonRage from '../moves/moves/dragon-rage.js';
import DragonTail from '../moves/moves/dragon-tail.js';
import DreamEater from '../moves/moves/dream-eater.js';
import DrillPeck from '../moves/moves/drill-peck.js';
import DynamicPunch from '../moves/moves/dynamic-punch.js';
import Earthquake from '../moves/moves/earthquake.js';
import EggBomb from '../moves/moves/egg-bomb.js';
import Ember from '../moves/moves/ember.js';
import Encore from '../moves/moves/encore.js';
import Endure from '../moves/moves/endure.js';
import Explosion from '../moves/moves/explosion.js';
import ExtremeSpeed from '../moves/moves/extreme-speed.js';
import FakeOut from '../moves/moves/fake-out.js';
import FakeTears from '../moves/moves/fake-tears.js';
import FalseSwipe from '../moves/moves/false-swipe.js';
import Feint from '../moves/moves/feint.js';
import FeintAttack from '../moves/moves/feint-attack.js';
import FireBlast from '../moves/moves/fire-blast.js';
import FirePunch from '../moves/moves/fire-punch.js';
import FireSpin from '../moves/moves/fire-spin.js';
import Fissure from '../moves/moves/fissure.js';
import Flail from '../moves/moves/flail.js';
import Flamethrower from '../moves/moves/flamethrower.js';
import FlameWheel from '../moves/moves/flame-wheel.js';
import FocusEnergy from '../moves/moves/focus-energy.js';
import FocusPunch from '../moves/moves/focus-punch.js';
import Foresight from '../moves/moves/foresight.js';
import FuryAttack from '../moves/moves/fury-attack.js';
import FurySwipes from '../moves/moves/fury-swipes.js';
import FutureSight from '../moves/moves/future-sight.js';
import GigaDrain from '../moves/moves/giga-drain.js';
import GigaImpact from '../moves/moves/giga-impact.js';
import Glare from '../moves/moves/glare.js';
import Growl from '../moves/moves/growl.js';
import Growth from '../moves/moves/growth.js';
import Guillotine from '../moves/moves/guillotine.js';
import Gust from '../moves/moves/gust.js';
import Hail from '../moves/moves/hail.js';
import Harden from '../moves/moves/harden.js';
import Haze from '../moves/moves/haze.js';
import Headbutt from '../moves/moves/headbutt.js';
import HelpingHand from '../moves/moves/helping-hand.js';
import HighJumpKick from '../moves/moves/high-jump-kick.js';
import HornAttack from '../moves/moves/horn-attack.js';
import HornDrill from '../moves/moves/horn-drill.js';
import HydroPump from '../moves/moves/hydro-pump.js';
import HyperBeam from '../moves/moves/hyper-beam.js';
import HyperFang from '../moves/moves/hyper-fang.js';
import Hypnosis from '../moves/moves/hypnosis.js';
import IceBeam from '../moves/moves/ice-beam.js';
import IcePunch from '../moves/moves/ice-punch.js';
import IceShard from '../moves/moves/ice-shard.js';
import IcicleSpear from '../moves/moves/icicle-spear.js';
import IcyWind from '../moves/moves/icy-wind.js';
import Ingrain from '../moves/moves/ingrain.js';
import IronTail from '../moves/moves/iron-tail.js';
import JumpKick from '../moves/moves/jump-kick.js';
import KarateChop from '../moves/moves/karate-chop.js';
import Kinesis from '../moves/moves/kinesis.js';
import KnockOff from '../moves/moves/knock-off.js';
import LastResort from '../moves/moves/last-resort.js';
import LeechLife from '../moves/moves/leech-life.js';
import LeechSeed from '../moves/moves/leech-seed.js';
import Leer from '../moves/moves/leer.js';
import Lick from '../moves/moves/lick.js';
import LightScreen from '../moves/moves/light-screen.js';
import LockOn from '../moves/moves/lock-on.js';
import LovelyKiss from '../moves/moves/lovely-kiss.js';
import LowKick from '../moves/moves/low-kick.js';
import LuckyChant from '../moves/moves/lucky-chant.js';
import MachPunch from '../moves/moves/mach-punch.js';
import Magnitude from '../moves/moves/magnitude.js';
import MeanLook from '../moves/moves/mean-look.js';
import Meditate from '../moves/moves/meditate.js';
import MeFirst from '../moves/moves/me-first.js';
import MegaDrain from '../moves/moves/mega-drain.js';
import Megahorn from '../moves/moves/megahorn.js';
import MegaKick from '../moves/moves/mega-kick.js';
import MegaPunch from '../moves/moves/mega-punch.js';
import Memento from '../moves/moves/memento.js';
import MetalClaw from '../moves/moves/metal-claw.js';
import MetalSound from '../moves/moves/metal-sound.js';
import Metronome from '../moves/moves/metronome.js';
import Mimic from '../moves/moves/mimic.js';
import MindReader from '../moves/moves/mind-reader.js';
import Minimize from '../moves/moves/minimize.js';
import MirrorMove from '../moves/moves/mirror-move.js';
import Mist from '../moves/moves/mist.js';
import Moonlight from '../moves/moves/moonlight.js';
import MudBomb from '../moves/moves/mud-bomb.js';
import MudShot from '../moves/moves/mud-shot.js';
import MudSlap from '../moves/moves/mud-slap.js';
import NastyPlot from '../moves/moves/nasty-plot.js';
import NaturalGift from '../moves/moves/natural-gift.js';
import NaturePower from '../moves/moves/nature-power.js';
import NightShade from '../moves/moves/night-shade.js';
import Outrage from '../moves/moves/outrage.js';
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
import PowerGem from '../moves/moves/power-gem.js';
import Protect from '../moves/moves/protect.js';
import Psybeam from '../moves/moves/psybeam.js';
import Psychic from '../moves/moves/psychic.js';
import PsychUp from '../moves/moves/psych-up.js';
import Psywave from '../moves/moves/psywave.js';
import Pursuit from '../moves/moves/pursuit.js';
import QuickAttack from '../moves/moves/quick-attack.js';
import Rage from '../moves/moves/rage.js';
import RainDance from '../moves/moves/rain-dance.js';
import RapidSpin from '../moves/moves/rapid-spin.js';
import RazorLeaf from '../moves/moves/razor-leaf.js';
import Recover from '../moves/moves/recover.js';
import Reflect from '../moves/moves/reflect.js';
import Refresh from '../moves/moves/refresh.js';
import Rest from '../moves/moves/rest.js';
import Revenge from '../moves/moves/revenge.js';
import Roar from '../moves/moves/roar.js';
import RockBlast from '../moves/moves/rock-blast.js';
import RockSlide from '../moves/moves/rock-slide.js';
import RockThrow from '../moves/moves/rock-throw.js';
import RolePlay from '../moves/moves/role-play.js';
import RollingKick from '../moves/moves/rolling-kick.js';
import Rollout from '../moves/moves/rollout.js';
import Safeguard from '../moves/moves/safeguard.js';
import SandAttack from '../moves/moves/sand-attack.js';
import SandTomb from '../moves/moves/sand-tomb.js';
import ScaryFace from '../moves/moves/scary-face.js';
import Scratch from '../moves/moves/scratch.js';
import Screech from '../moves/moves/screech.js';
import SeismicToss from '../moves/moves/seismic-toss.js';
import SelfDestruct from '../moves/moves/self-destruct.js';
import ShadowBall from '../moves/moves/shadow-ball.js';
import Sharpen from '../moves/moves/sharpen.js';
import ShockWave from '../moves/moves/shock-wave.js';
import SignalBeam from '../moves/moves/signal-beam.js';
import SilverWind from '../moves/moves/silver-wind.js';
import Sing from '../moves/moves/sing.js';
import SkullBash from '../moves/moves/skull-bash.js';
import SlackOff from '../moves/moves/slack-off.js';
import Slam from '../moves/moves/slam.js';
import Slash from '../moves/moves/slash.js';
import SleepPowder from '../moves/moves/sleep-powder.js';
import SleepTalk from '../moves/moves/sleep-talk.js';
import Sludge from '../moves/moves/sludge.js';
import SludgeBomb from '../moves/moves/sludge-bomb.js';
import Smog from '../moves/moves/smog.js';
import Smokescreen from '../moves/moves/smokescreen.js';
import Snore from '../moves/moves/snore.js';
import Soak from '../moves/moves/soak.js';
import SoftBoiled from '../moves/moves/soft-boiled.js';
import SolarBeam from '../moves/moves/solar-beam.js';
import SonicBoom from '../moves/moves/sonic-boom.js';
import Spark from '../moves/moves/spark.js';
import SpikeCannon from '../moves/moves/spike-cannon.js';
import Spite from '../moves/moves/spite.js';
import Splash from '../moves/moves/splash.js';
import Stomp from '../moves/moves/stomp.js';
import StormThrow from '../moves/moves/storm-throw.js';
import StringShot from '../moves/moves/string-shot.js';
import StunSpore from '../moves/moves/stun-spore.js';
import Submission from '../moves/moves/submission.js';
import Substitute from '../moves/moves/substitute.js';
import SuckerPunch from '../moves/moves/sucker-punch.js';
import SunnyDay from '../moves/moves/sunny-day.js';
import SuperFang from '../moves/moves/super-fang.js';
import Superpower from '../moves/moves/superpower.js';
import Supersonic from '../moves/moves/supersonic.js';
import Swagger from '../moves/moves/swagger.js';
import SweetScent from '../moves/moves/sweet-scent.js';
import Swift from '../moves/moves/swift.js';
import SwordsDance from '../moves/moves/swords-dance.js';
import Tackle from '../moves/moves/tackle.js';
import TailWhip from '../moves/moves/tail-whip.js';
import TakeDown from '../moves/moves/take-down.js';
import Teleport from '../moves/moves/teleport.js';
import Thrash from '../moves/moves/thrash.js';
import Thunder from '../moves/moves/thunder.js';
import Thunderbolt from '../moves/moves/thunderbolt.js';
import ThunderPunch from '../moves/moves/thunder-punch.js';
import ThunderShock from '../moves/moves/thunder-shock.js';
import ThunderWave from '../moves/moves/thunder-wave.js';
import ToxicSpikes from '../moves/moves/toxic-spikes.js';
import Transform from '../moves/moves/transform.js';
import TriAttack from '../moves/moves/tri-attack.js';
import Trick from '../moves/moves/trick.js';
import Twineedle from '../moves/moves/twineedle.js';
import Uproar from '../moves/moves/uproar.js';
import VacuumWave from '../moves/moves/vacuum-wave.js';
import VineWhip from '../moves/moves/vine-whip.js';
import ViseGrip from '../moves/moves/vise-grip.js';
import VitalThrow from '../moves/moves/vital-throw.js';
import WaterGun from '../moves/moves/water-gun.js';
import WaterPulse from '../moves/moves/water-pulse.js';
import WaterSport from '../moves/moves/water-sport.js';
import Whirlpool from '../moves/moves/whirlpool.js';
import Whirlwind from '../moves/moves/whirlwind.js';
import WillOWisp from '../moves/moves/will-o-wisp.js';
import WingAttack from '../moves/moves/wing-attack.js';
import Withdraw from '../moves/moves/withdraw.js';
import WorrySeed from '../moves/moves/worry-seed.js';
import Wrap from '../moves/moves/wrap.js';
import WringOut from '../moves/moves/wring-out.js';
import Yawn from '../moves/moves/yawn.js';
import ZapCannon from '../moves/moves/zap-cannon.js';
import ZenHeadbutt from '../moves/moves/zen-headbutt.js';

export const FRLG_LEARNSETS = {
  BULBASAUR: [[1, new Tackle().name], [1, new Growl().name], [7, new LeechSeed().name], [13, new VineWhip().name], [20, new PoisonPowder().name], [22, new RazorLeaf().name], [29, new Growth().name], [38, new SleepPowder().name], [46, new SolarBeam().name]],
  IVYSAUR: [[1, new Tackle().name], [1, new Growl().name], [1, new LeechSeed().name], [13, new VineWhip().name], [20, new PoisonPowder().name], [22, new RazorLeaf().name], [29, new Growth().name], [38, new SleepPowder().name], [46, new SolarBeam().name]],
  VENUSAUR: [[1, new Tackle().name], [1, new Growl().name], [1, new LeechSeed().name], [1, new VineWhip().name], [22, new RazorLeaf().name], [29, new Growth().name], [38, new SleepPowder().name], [46, new SolarBeam().name]],
  CHARMANDER: [[1, new Scratch().name], [1, new Growl().name], [7, new Ember().name], [13, new MetalClaw().name], [19, new Smokescreen().name], [25, new DragonRage().name], [31, new ScaryFace().name], [37, new Flamethrower().name], [43, new Slash().name]],
  CHARMELEON: [[1, new Scratch().name], [1, new Growl().name], [1, new Ember().name], [1, new MetalClaw().name], [17, new Smokescreen().name], [23, new DragonRage().name], [29, new ScaryFace().name], [35, new Flamethrower().name], [41, new Slash().name], [47, new DragonClaw().name]],
  CHARIZARD: [[1, new Scratch().name], [1, new Growl().name], [1, new Ember().name], [1, new MetalClaw().name], [1, new Smokescreen().name], [36, new ScaryFace().name], [44, new Slash().name], [54, new DragonClaw().name], [61, new FireSpin().name]],
  SQUIRTLE: [[1, new Tackle().name], [1, new TailWhip().name], [7, new Bubble().name], [13, new Withdraw().name], [20, new WaterGun().name], [27, new Bite().name], [34, new RapidSpin().name], [41, new Protect().name], [48, new RainDance().name], [55, new SkullBash().name]],
  WARTORTLE: [[1, new Tackle().name], [1, new TailWhip().name], [1, new Bubble().name], [13, new Withdraw().name], [20, new WaterGun().name], [27, new Bite().name], [34, new RapidSpin().name], [41, new Protect().name], [48, new RainDance().name], [55, new SkullBash().name]],
  BLASTOISE: [[1, new Tackle().name], [1, new TailWhip().name], [1, new Bubble().name], [1, new Withdraw().name], [1, new WaterGun().name], [36, new Bite().name], [46, new Protect().name], [52, new RainDance().name], [58, new SkullBash().name], [68, new HydroPump().name]],
  CATERPIE: [[1, new Tackle().name], [1, new StringShot().name]],
  METAPOD: [[1, new Harden().name]],
  BUTTERFREE: [[1, new Confusion().name], [12, new PoisonPowder().name], [15, new StunSpore().name], [16, new SleepPowder().name], [19, new Supersonic().name], [23, new Whirlwind().name], [28, new Psybeam().name], [34, new SilverWind().name]],
  WEEDLE: [[1, new PoisonSting().name], [1, new StringShot().name]],
  KAKUNA: [[1, new Harden().name]],
  BEEDRILL: [[1, new FuryAttack().name], [20, new Twineedle().name], [25, new PinMissile().name], [30, new Agility().name], [35, new FocusEnergy().name], [40, new Rage().name]],
  PIDGEY: [[1, new Tackle().name], [1, new SandAttack().name], [9, new Gust().name], [14, new QuickAttack().name], [20, new Whirlwind().name], [25, new WingAttack().name], [31, new Agility().name], [38, new MirrorMove().name]],
  PIDGEOTTO: [[1, new Tackle().name], [1, new SandAttack().name], [1, new Gust().name], [9, new QuickAttack().name], [20, new Whirlwind().name], [27, new WingAttack().name], [34, new Agility().name], [42, new MirrorMove().name]],
  PIDGEOT: [[1, new Tackle().name], [1, new SandAttack().name], [1, new Gust().name], [1, new QuickAttack().name], [1, new Whirlwind().name], [38, new WingAttack().name], [44, new Agility().name], [54, new MirrorMove().name]],
  RATTATA: [[1, new Tackle().name], [1, new TailWhip().name], [7, new QuickAttack().name], [13, new HyperFang().name], [20, new FocusEnergy().name], [27, new SuperFang().name], [34, new Screech().name]],
  RATICATE: [[1, new Tackle().name], [1, new TailWhip().name], [1, new QuickAttack().name], [1, new HyperFang().name], [21, new ScaryFace().name], [28, new SuperFang().name], [35, new Screech().name], [42, new HyperBeam().name]],
  SPEAROW: [[1, new Peck().name], [1, new Growl().name], [9, new Leer().name], [15, new FuryAttack().name], [22, new MirrorMove().name], [29, new DrillPeck().name], [36, new Agility().name]],
  FEAROW: [[1, new Peck().name], [1, new Growl().name], [1, new Leer().name], [1, new FuryAttack().name], [25, new MirrorMove().name], [34, new DrillPeck().name], [43, new Agility().name]],
  EKANS: [[1, new Wrap().name], [1, new Leer().name], [9, new PoisonSting().name], [15, new Bite().name], [23, new Glare().name], [30, new Screech().name], [38, new Acid().name]],
  ARBOK: [[1, new Wrap().name], [1, new Leer().name], [1, new PoisonSting().name], [1, new Bite().name], [22, new Glare().name], [27, new Screech().name], [36, new Acid().name], [40, new Earthquake().name]],
  PIKACHU: [[1, new ThunderShock().name], [1, new Growl().name], [6, new TailWhip().name], [8, new ThunderWave().name], [11, new QuickAttack().name], [15, new DoubleTeam().name], [20, new Slam().name], [26, new Thunderbolt().name], [33, new Agility().name], [41, new Thunder().name], [50, new LightScreen().name]],
  RAICHU: [[1, new ThunderShock().name], [1, new TailWhip().name], [1, new ThunderWave().name], [1, new QuickAttack().name], [1, new DoubleTeam().name], [26, new Slam().name], [26, new Thunderbolt().name], [33, new Agility().name], [41, new Thunder().name], [50, new LightScreen().name]],
  SANDSHREW: [[1, new Scratch().name], [1, new DefenseCurl().name], [11, new SandAttack().name], [17, new PoisonSting().name], [23, new Slash().name], [31, new Swift().name], [38, new FurySwipes().name], [45, new SandTomb().name]],
  SANDSLASH: [[1, new Scratch().name], [1, new DefenseCurl().name], [1, new SandAttack().name], [1, new PoisonSting().name], [27, new Slash().name], [36, new Swift().name], [43, new FurySwipes().name], [52, new SandTomb().name]],
  NIDORAN_F: [[1, new Growl().name], [1, new Tackle().name], [1, new Scratch().name], [8, new TailWhip().name], [12, new DoubleKick().name], [17, new PoisonSting().name], [23, new FocusEnergy().name], [30, new Bite().name], [38, new FurySwipes().name], [44, new Scratch().name]],
  NIDORINA: [[1, new Growl().name], [1, new Tackle().name], [1, new Scratch().name], [1, new TailWhip().name], [1, new DoubleKick().name], [1, new PoisonSting().name], [23, new FocusEnergy().name], [30, new Bite().name], [38, new FurySwipes().name], [44, new Scratch().name]],
  NIDOQUEEN: [[1, new Tackle().name], [1, new Scratch().name], [1, new DoubleKick().name], [1, new PoisonSting().name], [1, new FocusEnergy().name], [38, new Bite().name], [44, new FurySwipes().name], [50, new HornDrill().name]],
  NIDORAN_M: [[1, new Leer().name], [1, new Tackle().name], [1, new Scratch().name], [8, new FocusEnergy().name], [12, new DoubleKick().name], [17, new PoisonSting().name], [23, new Leer().name], [30, new Bite().name], [38, new FurySwipes().name], [44, new HornAttack().name]],
  NIDORINO: [[1, new Leer().name], [1, new Tackle().name], [1, new Scratch().name], [1, new FocusEnergy().name], [1, new DoubleKick().name], [1, new PoisonSting().name], [23, new Leer().name], [30, new Bite().name], [38, new FurySwipes().name], [44, new HornAttack().name]],
  NIDOKING: [[1, new Tackle().name], [1, new Scratch().name], [1, new DoubleKick().name], [1, new PoisonSting().name], [1, new FocusEnergy().name], [38, new Bite().name], [44, new FurySwipes().name], [50, new HornDrill().name]],
  CLEFAIRY: [[1, new Pound().name], [1, new Growl().name], [5, new Encore().name], [9, new Sing().name], [13, new DoubleSlap().name], [17, new Minimize().name], [21, new Metronome().name], [25, new DefenseCurl().name], [29, new SoftBoiled().name], [33, new BodySlam().name], [37, new DoubleEdge().name]],
  CLEFABLE: [[1, new Pound().name], [1, new Growl().name], [1, new Encore().name], [1, new Sing().name], [1, new DoubleSlap().name], [1, new Minimize().name], [1, new Metronome().name], [1, new DefenseCurl().name], [1, new SoftBoiled().name], [33, new BodySlam().name], [39, new DoubleEdge().name], [44, new HyperBeam().name]],
  VULPIX: [[1, new Ember().name], [1, new TailWhip().name], [7, new Roar().name], [13, new QuickAttack().name], [19, new WillOWisp().name], [25, new ConfuseRay().name], [31, new FireSpin().name], [37, new Flamethrower().name]],
  NINETALES: [[1, new Ember().name], [1, new TailWhip().name], [1, new Roar().name], [1, new QuickAttack().name], [1, new WillOWisp().name], [25, new ConfuseRay().name], [31, new FireSpin().name], [37, new Flamethrower().name]],
  JIGGLYPUFF: [[1, new Sing().name], [1, new DefenseCurl().name], [4, new Pound().name], [9, new Disable().name], [14, new Rollout().name], [19, new DoubleSlap().name], [24, new Rest().name], [29, new BodySlam().name], [34, new DoubleEdge().name], [39, new Mimic().name]],
  WIGGLYTUFF: [[1, new Sing().name], [1, new DefenseCurl().name], [1, new Pound().name], [1, new Disable().name], [1, new Rollout().name], [1, new DoubleSlap().name], [1, new Rest().name], [1, new BodySlam().name], [39, new DoubleEdge().name], [44, new Mimic().name], [49, new HyperBeam().name]],
  ZUBAT: [[1, new LeechLife().name], [1, new Supersonic().name], [9, new Astonish().name], [15, new Bite().name], [21, new WingAttack().name], [28, new ConfuseRay().name], [35, new AirCutter().name], [42, new MeanLook().name], [50, new Haze().name]],
  GOLBAT: [[1, new LeechLife().name], [1, new Supersonic().name], [1, new Astonish().name], [1, new Bite().name], [23, new WingAttack().name], [32, new ConfuseRay().name], [39, new AirCutter().name], [46, new MeanLook().name], [54, new Haze().name]],
  ODDISH: [[1, new Absorb().name], [1, new SweetScent().name], [7, new Acid().name], [13, new PoisonPowder().name], [15, new StunSpore().name], [17, new SleepPowder().name], [21, new MegaDrain().name], [27, new LuckyChant().name], [33, new NaturalGift().name], [39, new Moonlight().name], [45, new PetalDance().name]],
  GLOOM: [[1, new Absorb().name], [1, new SweetScent().name], [1, new Acid().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [1, new SleepPowder().name], [1, new MegaDrain().name], [27, new LuckyChant().name], [33, new NaturalGift().name], [39, new Moonlight().name], [45, new PetalDance().name]],
  VILEPLUME: [[1, new Absorb().name], [1, new SweetScent().name], [1, new Acid().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [1, new SleepPowder().name], [1, new MegaDrain().name], [1, new PetalDance().name]],
  PARAS: [[1, new Scratch().name], [1, new StunSpore().name], [7, new LeechLife().name], [17, new PoisonPowder().name], [22, new Slash().name], [27, new Growth().name], [32, new GigaDrain().name], [39, new Aromatherapy().name]],
  PARASECT: [[1, new Scratch().name], [1, new StunSpore().name], [1, new LeechLife().name], [1, new PoisonPowder().name], [24, new Slash().name], [29, new Growth().name], [38, new GigaDrain().name], [45, new Aromatherapy().name]],
  VENONAT: [[1, new Tackle().name], [1, new Disable().name], [1, new Foresight().name], [9, new Supersonic().name], [13, new Confusion().name], [17, new PoisonPowder().name], [21, new LeechLife().name], [25, new StunSpore().name], [29, new Psybeam().name], [33, new SleepPowder().name], [37, new SignalBeam().name], [41, new ZenHeadbutt().name]],
  VENOMOTH: [[1, new Tackle().name], [1, new Disable().name], [1, new Foresight().name], [1, new Supersonic().name], [1, new Confusion().name], [1, new PoisonPowder().name], [1, new LeechLife().name], [1, new StunSpore().name], [31, new Psybeam().name], [35, new SleepPowder().name], [39, new SignalBeam().name], [43, new ZenHeadbutt().name]],
  DIGLETT: [[1, new Scratch().name], [1, new Growl().name], [5, new Astonish().name], [9, new MudSlap().name], [17, new Magnitude().name], [25, new Dig().name], [33, new FeintAttack().name], [41, new SandTomb().name], [49, new Earthquake().name], [57, new Fissure().name]],
  DUGTRIO: [[1, new Scratch().name], [1, new Growl().name], [1, new Astonish().name], [1, new MudSlap().name], [1, new Magnitude().name], [19, new Dig().name], [27, new FeintAttack().name], [35, new SandTomb().name], [43, new Earthquake().name], [55, new Fissure().name]],
  MEOWTH: [[1, new Scratch().name], [1, new Growl().name], [7, new TailWhip().name], [13, new SandAttack().name], [19, new FurySwipes().name], [25, new Screech().name], [31, new Slash().name], [37, new PayDay().name], [43, new Bite().name]],
  PERSIAN: [[1, new Scratch().name], [1, new Growl().name], [1, new TailWhip().name], [1, new SandAttack().name], [1, new FurySwipes().name], [1, new Screech().name], [31, new Slash().name], [37, new PayDay().name], [43, new Bite().name], [51, new HyperBeam().name]],
  PSYDUCK: [[1, new WaterSport().name], [1, new Scratch().name], [1, new TailWhip().name], [5, new WaterGun().name], [11, new Disable().name], [16, new Confusion().name], [21, new WaterPulse().name], [27, new FurySwipes().name], [33, new Screech().name], [40, new PsychUp().name], [45, new Amnesia().name], [52, new Psychic().name], [58, new FutureSight().name]],
  GOLDUCK: [[1, new WaterSport().name], [1, new Scratch().name], [1, new TailWhip().name], [1, new WaterGun().name], [1, new Disable().name], [1, new Confusion().name], [1, new WaterPulse().name], [28, new FurySwipes().name], [34, new Screech().name], [41, new PsychUp().name], [46, new Amnesia().name], [53, new Psychic().name], [59, new FutureSight().name]],
  MANKEY: [[1, new Scratch().name], [1, new Leer().name], [1, new FocusEnergy().name], [7, new FurySwipes().name], [15, new KarateChop().name], [21, new SeismicToss().name], [27, new Screech().name], [33, new CrossChop().name], [40, new Swagger().name], [45, new Thrash().name]],
  PRIMEAPE: [[1, new Scratch().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new FurySwipes().name], [1, new KarateChop().name], [1, new SeismicToss().name], [27, new Screech().name], [33, new CrossChop().name], [40, new Swagger().name], [45, new Thrash().name], [60, new HyperBeam().name]],
  GROWLITHE: [[1, new Bite().name], [1, new Roar().name], [7, new Ember().name], [13, new Leer().name], [19, new TakeDown().name], [25, new FlameWheel().name], [31, new Agility().name], [39, new Flamethrower().name], [50, new FireBlast().name]],
  ARCANINE: [[1, new Bite().name], [1, new Roar().name], [1, new Ember().name], [1, new Leer().name], [1, new TakeDown().name], [1, new FlameWheel().name], [1, new Agility().name], [39, new Flamethrower().name], [50, new FireBlast().name]],
  POLIWAG: [[1, new WaterSport().name], [1, new WaterGun().name], [7, new Hypnosis().name], [16, new BubbleBeam().name], [19, new DoubleSlap().name], [24, new RainDance().name], [31, new BodySlam().name], [39, new Amnesia().name], [48, new HydroPump().name]],
  POLIWHIRL: [[1, new WaterSport().name], [1, new WaterGun().name], [1, new Hypnosis().name], [1, new BubbleBeam().name], [1, new DoubleSlap().name], [1, new RainDance().name], [33, new BodySlam().name], [41, new Amnesia().name], [52, new HydroPump().name]],
  POLIWRATH: [[1, new WaterSport().name], [1, new WaterGun().name], [1, new Hypnosis().name], [1, new BubbleBeam().name], [1, new DoubleSlap().name], [1, new RainDance().name], [1, new BodySlam().name], [1, new Amnesia().name], [1, new HydroPump().name]],
  ABRA: [[1, new Teleport().name]],
  KADABRA: [[1, new Teleport().name], [1, new Kinesis().name], [16, new Confusion().name], [20, new Disable().name], [27, new Psybeam().name], [31, new Recover().name], [38, new Psychic().name], [42, new Reflect().name], [48, new Trick().name]],
  ALAKAZAM: [[1, new Teleport().name], [1, new Kinesis().name], [1, new Confusion().name], [1, new Disable().name], [1, new Psybeam().name], [1, new Recover().name], [1, new Psychic().name], [1, new Reflect().name], [1, new Trick().name]],
  MACHOP: [[1, new LowKick().name], [1, new Leer().name], [7, new FocusEnergy().name], [13, new KarateChop().name], [19, new SeismicToss().name], [25, new Foresight().name], [31, new Revenge().name], [37, new VitalThrow().name], [43, new Submission().name], [49, new CrossChop().name], [55, new ScaryFace().name], [61, new DynamicPunch().name]],
  MACHOKE: [[1, new LowKick().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new KarateChop().name], [1, new SeismicToss().name], [1, new Foresight().name], [28, new Revenge().name], [34, new VitalThrow().name], [40, new Submission().name], [46, new CrossChop().name], [52, new ScaryFace().name], [58, new DynamicPunch().name]],
  MACHAMP: [[1, new LowKick().name], [1, new Leer().name], [1, new FocusEnergy().name], [1, new KarateChop().name], [1, new SeismicToss().name], [1, new Foresight().name], [1, new Revenge().name], [1, new VitalThrow().name], [1, new Submission().name], [1, new CrossChop().name], [1, new ScaryFace().name], [1, new DynamicPunch().name]],
  BELLSPROUT: [[1, new VineWhip().name], [1, new Growth().name], [7, new Wrap().name], [13, new SleepPowder().name], [15, new PoisonPowder().name], [21, new StunSpore().name], [26, new Acid().name], [33, new KnockOff().name], [39, new SweetScent().name], [45, new RazorLeaf().name], [51, new Slam().name]],
  WEEPINBELL: [[1, new VineWhip().name], [1, new Growth().name], [1, new Wrap().name], [1, new SleepPowder().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [29, new Acid().name], [35, new KnockOff().name], [41, new SweetScent().name], [47, new RazorLeaf().name], [53, new Slam().name]],
  VICTREEBEL: [[1, new VineWhip().name], [1, new Growth().name], [1, new Wrap().name], [1, new SleepPowder().name], [1, new PoisonPowder().name], [1, new StunSpore().name], [1, new Acid().name], [1, new KnockOff().name], [1, new SweetScent().name], [1, new RazorLeaf().name], [1, new Slam().name]],
  TENTACOOL: [[1, new PoisonSting().name], [1, new Supersonic().name], [7, new Constrict().name], [13, new Acid().name], [19, new ToxicSpikes().name], [25, new WaterPulse().name], [30, new Wrap().name], [35, new BubbleBeam().name], [39, new Barrier().name], [44, new Screech().name], [48, new HydroPump().name], [54, new SludgeBomb().name]],
  TENTACRUEL: [[1, new PoisonSting().name], [1, new Supersonic().name], [1, new Constrict().name], [1, new Acid().name], [1, new ToxicSpikes().name], [1, new WaterPulse().name], [1, new Wrap().name], [30, new BubbleBeam().name], [35, new Barrier().name], [40, new Screech().name], [47, new HydroPump().name], [56, new SludgeBomb().name]],
  GEODUDE: [[1, new Tackle().name], [1, new DefenseCurl().name], [11, new RockThrow().name], [16, new Magnitude().name], [21, new SelfDestruct().name], [26, new RockSlide().name], [31, new Rollout().name], [36, new RockBlast().name], [41, new Earthquake().name], [46, new Explosion().name]],
  GRAVELER: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new RockThrow().name], [1, new Magnitude().name], [1, new SelfDestruct().name], [26, new RockSlide().name], [31, new Rollout().name], [36, new RockBlast().name], [41, new Earthquake().name], [46, new Explosion().name]],
  GOLEM: [[1, new Tackle().name], [1, new DefenseCurl().name], [1, new RockThrow().name], [1, new Magnitude().name], [1, new SelfDestruct().name], [1, new RockSlide().name], [1, new Rollout().name], [1, new Earthquake().name], [1, new Explosion().name]],
  PONYTA: [[1, new Tackle().name], [1, new Growl().name], [7, new TailWhip().name], [13, new Ember().name], [19, new Stomp().name], [25, new FlameWheel().name], [31, new FireSpin().name], [38, new TakeDown().name], [45, new Agility().name], [51, new Bounce().name], [55, new Flamethrower().name], [60, new FireBlast().name]],
  RAPIDASH: [[1, new Tackle().name], [1, new Growl().name], [1, new TailWhip().name], [1, new Ember().name], [1, new Stomp().name], [1, new FlameWheel().name], [1, new FireSpin().name], [38, new TakeDown().name], [45, new Agility().name], [51, new Bounce().name], [55, new Flamethrower().name], [62, new FireBlast().name]],
  SLOWPOKE: [[1, new Curse().name], [1, new Yawn().name], [1, new Tackle().name], [5, new Growl().name], [15, new WaterGun().name], [17, new Confusion().name], [23, new Disable().name], [29, new Headbutt().name], [33, new WaterPulse().name], [37, new ZenHeadbutt().name], [43, new SlackOff().name], [50, new Amnesia().name], [55, new Psychic().name]],
  SLOWBRO: [[1, new Curse().name], [1, new Yawn().name], [1, new Tackle().name], [1, new Growl().name], [1, new WaterGun().name], [1, new Confusion().name], [1, new Disable().name], [1, new Headbutt().name], [1, new WaterPulse().name], [1, new ZenHeadbutt().name], [1, new SlackOff().name], [1, new Amnesia().name], [1, new Psychic().name]],
  MAGNEMITE: [[1, new MetalSound().name], [1, new Tackle().name], [6, new ThunderShock().name], [11, new Supersonic().name], [16, new SonicBoom().name], [21, new ThunderWave().name], [26, new Spark().name], [31, new LockOn().name], [36, new Swift().name], [41, new Screech().name], [46, new ZapCannon().name]],
  MAGNETON: [[1, new MetalSound().name], [1, new Tackle().name], [1, new ThunderShock().name], [1, new Supersonic().name], [1, new SonicBoom().name], [1, new ThunderWave().name], [1, new Spark().name], [31, new LockOn().name], [36, new Swift().name], [41, new Screech().name], [46, new ZapCannon().name]],
  FARFETCHD: [[1, new Peck().name], [1, new SandAttack().name], [7, new Leer().name], [13, new FuryAttack().name], [17, new SwordsDance().name], [25, new Cut().name], [31, new Slash().name], [39, new Agility().name], [44, new FalseSwipe().name]],
  DODUO: [[1, new Peck().name], [1, new Growl().name], [13, new QuickAttack().name], [19, new Rage().name], [25, new FuryAttack().name], [31, new Pursuit().name], [37, new TriAttack().name], [43, new Agility().name], [48, new DrillPeck().name], [54, new HyperBeam().name]],
  DODRIO: [[1, new Peck().name], [1, new Growl().name], [1, new QuickAttack().name], [1, new Rage().name], [1, new FuryAttack().name], [31, new Pursuit().name], [38, new TriAttack().name], [45, new Agility().name], [51, new DrillPeck().name], [58, new HyperBeam().name]],
  SEEL: [[1, new Headbutt().name], [1, new Growl().name], [7, new WaterSport().name], [13, new IcyWind().name], [19, new Encore().name], [25, new IceShard().name], [31, new Rest().name], [37, new TakeDown().name], [44, new AuroraBeam().name], [50, new Safeguard().name], [57, new Hail().name]],
  DEWGONG: [[1, new Headbutt().name], [1, new Growl().name], [1, new WaterSport().name], [1, new IcyWind().name], [1, new Encore().name], [1, new IceShard().name], [1, new Rest().name], [1, new TakeDown().name], [44, new AuroraBeam().name], [50, new Safeguard().name], [57, new Blizzard().name]],
  GRIMER: [[1, new Pound().name], [1, new Harden().name], [1, new Disable().name], [6, new PoisonGas().name], [11, new Minimize().name], [16, new Sludge().name], [21, new Screech().name], [26, new MudBomb().name], [31, new AcidArmor().name], [36, new SludgeBomb().name], [41, new Memento().name]],
  MUK: [[1, new Pound().name], [1, new Harden().name], [1, new Disable().name], [1, new PoisonGas().name], [1, new Minimize().name], [1, new Sludge().name], [1, new Screech().name], [1, new MudBomb().name], [1, new AcidArmor().name], [1, new SludgeBomb().name], [1, new Memento().name]],
  SHELLDER: [[1, new Tackle().name], [1, new Withdraw().name], [9, new Supersonic().name], [14, new IcicleSpear().name], [19, new Protect().name], [24, new Leer().name], [29, new Clamp().name], [34, new AuroraBeam().name], [39, new Whirlpool().name], [44, new IceBeam().name], [49, new Blizzard().name]],
  CLOYSTER: [[1, new Tackle().name], [1, new Withdraw().name], [1, new Supersonic().name], [1, new IcicleSpear().name], [1, new Protect().name], [1, new Leer().name], [1, new Clamp().name], [1, new AuroraBeam().name], [1, new Whirlpool().name], [1, new IceBeam().name], [1, new Blizzard().name], [1, new SpikeCannon().name]],
  GASTLY: [[1, new Hypnosis().name], [1, new Lick().name], [1, new Spite().name], [8, new MeanLook().name], [11, new Curse().name], [15, new NightShade().name], [18, new ConfuseRay().name], [22, new SuckerPunch().name], [29, new ShadowBall().name], [36, new DreamEater().name], [43, new DestinyBond().name]],
  HAUNTER: [[1, new Hypnosis().name], [1, new Lick().name], [1, new Spite().name], [1, new MeanLook().name], [1, new Curse().name], [1, new NightShade().name], [1, new ConfuseRay().name], [1, new SuckerPunch().name], [29, new ShadowBall().name], [36, new DreamEater().name], [43, new DestinyBond().name]],
  GENGAR: [[1, new Hypnosis().name], [1, new Lick().name], [1, new Spite().name], [1, new MeanLook().name], [1, new Curse().name], [1, new NightShade().name], [1, new ConfuseRay().name], [1, new SuckerPunch().name], [1, new ShadowBall().name], [1, new DreamEater().name], [1, new DestinyBond().name]],
  ONIX: [[1, new Tackle().name], [1, new Screech().name], [1, new Bind().name], [9, new RockThrow().name], [19, new Rage().name], [25, new Slam().name], [33, new RockSlide().name], [43, new Dig().name], [52, new IronTail().name]],
  DROWZEE: [[1, new Pound().name], [1, new Hypnosis().name], [1, new Disable().name], [7, new Confusion().name], [11, new Headbutt().name], [17, new PoisonGas().name], [21, new Meditate().name], [27, new Psybeam().name], [31, new PsychUp().name], [37, new Psychic().name], [41, new FutureSight().name], [47, new NastyPlot().name]],
  HYPNO: [[1, new Pound().name], [1, new Hypnosis().name], [1, new Disable().name], [1, new Confusion().name], [1, new Headbutt().name], [1, new PoisonGas().name], [1, new Meditate().name], [1, new Psybeam().name], [1, new PsychUp().name], [1, new Psychic().name], [1, new FutureSight().name], [1, new NastyPlot().name]],
  KRABBY: [[1, new Bubble().name], [1, new Leer().name], [1, new ViseGrip().name], [5, new Harden().name], [12, new BubbleBeam().name], [18, new MudShot().name], [25, new Stomp().name], [31, new MetalClaw().name], [37, new Protect().name], [43, new Crabhammer().name], [50, new Guillotine().name]],
  KINGLER: [[1, new Bubble().name], [1, new Leer().name], [1, new ViseGrip().name], [1, new Harden().name], [1, new BubbleBeam().name], [1, new MudShot().name], [1, new Stomp().name], [1, new MetalClaw().name], [1, new Protect().name], [1, new Crabhammer().name], [1, new Guillotine().name]],
  VOLTORB: [[1, new Charge().name], [1, new Tackle().name], [1, new SonicBoom().name], [9, new Spark().name], [17, new Rollout().name], [21, new Screech().name], [27, new ThunderWave().name], [33, new LightScreen().name], [39, new Swift().name], [43, new SelfDestruct().name], [49, new Thunder().name], [55, new Explosion().name]],
  ELECTRODE: [[1, new Charge().name], [1, new Tackle().name], [1, new SonicBoom().name], [1, new Spark().name], [1, new Rollout().name], [1, new Screech().name], [1, new ThunderWave().name], [1, new LightScreen().name], [1, new Swift().name], [1, new SelfDestruct().name], [1, new Thunder().name], [1, new Explosion().name]],
  EXEGGCUTE: [[1, new Uproar().name], [1, new Hypnosis().name], [1, new Reflect().name], [7, new LeechSeed().name], [13, new BulletSeed().name], [19, new StunSpore().name], [25, new PoisonPowder().name], [31, new SleepPowder().name], [37, new SolarBeam().name], [43, new WorrySeed().name]],
  EXEGGUTOR: [[1, new Uproar().name], [1, new Hypnosis().name], [1, new Reflect().name], [1, new LeechSeed().name], [1, new BulletSeed().name], [1, new StunSpore().name], [1, new PoisonPowder().name], [1, new SleepPowder().name], [1, new SolarBeam().name], [1, new WorrySeed().name], [1, new EggBomb().name]],
  CUBONE: [[1, new Growl().name], [1, new TailWhip().name], [1, new BoneClub().name], [5, new Leer().name], [9, new Headbutt().name], [13, new FocusEnergy().name], [17, new Bonemerang().name], [21, new Rage().name], [25, new FalseSwipe().name], [33, new BoneRush().name], [41, new Thrash().name]],
  MAROWAK: [[1, new Growl().name], [1, new TailWhip().name], [1, new BoneClub().name], [1, new Leer().name], [1, new Headbutt().name], [1, new FocusEnergy().name], [1, new Bonemerang().name], [1, new Rage().name], [1, new FalseSwipe().name], [33, new BoneRush().name], [41, new Thrash().name], [48, new DoubleEdge().name]],
  HITMONLEE: [[1, new DoubleKick().name], [1, new Meditate().name], [1, new RollingKick().name], [6, new JumpKick().name], [11, new FocusEnergy().name], [16, new HighJumpKick().name], [26, new MindReader().name], [31, new Foresight().name], [36, new MegaKick().name], [41, new QuickAttack().name], [46, new CloseCombat().name]],
  HITMONCHAN: [[1, new CometPunch().name], [1, new Leer().name], [6, new Bide().name], [11, new Counter().name], [16, new Agility().name], [21, new BulletPunch().name], [26, new Feint().name], [31, new MachPunch().name], [36, new Detect().name], [41, new FocusPunch().name], [46, new CloseCombat().name]],
  LICKITUNG: [[1, new Lick().name], [1, new Growl().name], [7, 'tongue slap' /* TODO: no move class found */], [13, new Disable().name], [25, new Slam().name], [31, new Rollout().name], [37, new Screech().name], [43, new DefenseCurl().name], [51, new Stomp().name], [59, new BodySlam().name]],
  KOFFING: [[1, new Tackle().name], [1, new Smog().name], [1, new Smokescreen().name], [9, new Sludge().name], [17, new SelfDestruct().name], [21, new Haze().name], [27, new SludgeBomb().name], [33, new Explosion().name], [39, new DestinyBond().name], [45, new Memento().name]],
  WEEZING: [[1, new Tackle().name], [1, new Smog().name], [1, new Smokescreen().name], [1, new Sludge().name], [1, new SelfDestruct().name], [1, new Haze().name], [1, new SludgeBomb().name], [1, new Explosion().name], [1, new DestinyBond().name], [1, new Memento().name]],
  RHYHORN: [[1, new HornAttack().name], [1, new TailWhip().name], [1, new FuryAttack().name], [10, new ScaryFace().name], [20, new Stomp().name], [30, new RockBlast().name], [40, new HornDrill().name], [50, new TakeDown().name], [60, new Earthquake().name]],
  RHYDON: [[1, new HornAttack().name], [1, new TailWhip().name], [1, new FuryAttack().name], [1, new ScaryFace().name], [1, new Stomp().name], [1, new RockBlast().name], [1, new HornDrill().name], [1, new TakeDown().name], [1, new Earthquake().name], [68, new Megahorn().name]],
  CHANSEY: [[1, new Pound().name], [1, new Growl().name], [5, new TailWhip().name], [9, new Refresh().name], [13, new SoftBoiled().name], [17, new DoubleSlap().name], [23, new Minimize().name], [29, new Sing().name], [33, new EggBomb().name], [39, new DefenseCurl().name], [45, new LightScreen().name], [51, new DoubleEdge().name]],
  TANGELA: [[1, new Ingrain().name], [1, new Constrict().name], [1, new Absorb().name], [7, new SleepPowder().name], [13, new VineWhip().name], [21, new Bind().name], [27, new MegaDrain().name], [33, new Slam().name], [42, new StunSpore().name], [48, new NaturePower().name], [54, new WringOut().name]],
  KANGASKHAN: [[1, new CometPunch().name], [1, new Leer().name], [7, new FakeOut().name], [13, new TailWhip().name], [15, new Bite().name], [23, new DoubleHit().name], [31, new MegaPunch().name], [39, new Rage().name], [43, new DizzyPunch().name], [49, new Outrage().name], [59, new HyperBeam().name]],
  HORSEA: [[1, new Bubble().name], [1, new Smokescreen().name], [8, new Leer().name], [15, new WaterGun().name], [22, new FocusEnergy().name], [29, new BubbleBeam().name], [36, new Agility().name], [43, new HydroPump().name], [50, new DragonDance().name]],
  SEADRA: [[1, new Bubble().name], [1, new Smokescreen().name], [1, new Leer().name], [1, new WaterGun().name], [1, new FocusEnergy().name], [1, new BubbleBeam().name], [1, new Agility().name], [1, new HydroPump().name], [1, new DragonDance().name]],
  GOLDEEN: [[1, new Peck().name], [1, new TailWhip().name], [1, new WaterSport().name], [7, new Supersonic().name], [17, new HornAttack().name], [24, new Flail().name], [31, new WaterPulse().name], [38, new Agility().name], [45, new Megahorn().name], [52, new Soak().name]],
  SEAKING: [[1, new Peck().name], [1, new TailWhip().name], [1, new WaterSport().name], [1, new Supersonic().name], [1, new HornAttack().name], [1, new Flail().name], [1, new WaterPulse().name], [1, new Agility().name], [1, new Megahorn().name], [1, new Soak().name]],
  STARYU: [[1, new Tackle().name], [1, new Harden().name], [6, new WaterGun().name], [10, new RapidSpin().name], [14, new Recover().name], [20, new Psywave().name], [25, new Swift().name], [30, new Camouflage().name], [35, new BubbleBeam().name], [40, new CosmicPower().name], [45, new PowerGem().name], [50, new HydroPump().name]],
  STARMIE: [[1, new Tackle().name], [1, new Harden().name], [1, new WaterGun().name], [1, new RapidSpin().name], [1, new Recover().name], [1, new Psywave().name], [1, new Swift().name], [1, new Camouflage().name], [1, new BubbleBeam().name], [1, new CosmicPower().name], [1, new PowerGem().name], [1, new HydroPump().name], [1, new ConfuseRay().name]],
  MR_MIME: [[1, new Confusion().name], [1, new Pound().name], [1, new Encore().name], [4, new Confusion().name], [8, new LightScreen().name], [11, new Meditate().name], [15, new DoubleSlap().name], [19, new Mimic().name], [22, new Psybeam().name], [26, new Reflect().name], [29, new PsychUp().name], [33, new Substitute().name], [36, new Psybeam().name], [40, new Trick().name], [43, new Psychic().name], [47, new RolePlay().name], [50, new BatonPass().name], [54, new Safeguard().name]],
  SCYTHER: [[1, new VacuumWave().name], [1, new QuickAttack().name], [1, new Leer().name], [9, new FocusEnergy().name], [17, new Pursuit().name], [25, new FalseSwipe().name], [33, new Agility().name], [41, new WingAttack().name], [49, new Slash().name], [57, new SwordsDance().name], [65, new AirSlash().name]],
  JYNX: [[1, new Pound().name], [1, new Lick().name], [1, new LovelyKiss().name], [9, new PowderSnow().name], [13, new DoubleSlap().name], [18, new IcePunch().name], [22, new MeanLook().name], [27, new FakeTears().name], [33, new Blizzard().name], [38, new PerishSong().name], [43, new Psychic().name]],
  ELECTABUZZ: [[1, new QuickAttack().name], [1, new Leer().name], [9, new ThunderShock().name], [13, new LowKick().name], [18, new Swift().name], [22, new ShockWave().name], [27, new ThunderWave().name], [33, new ThunderPunch().name], [38, new LightScreen().name], [43, new Thunder().name], [48, new FirePunch().name]],
  MAGMAR: [[1, new Ember().name], [1, new Leer().name], [1, new Smokescreen().name], [9, new Smog().name], [13, new FirePunch().name], [18, new ConfuseRay().name], [22, new FeintAttack().name], [27, new FlameWheel().name], [33, new SunnyDay().name], [38, new Flamethrower().name], [43, new FireBlast().name], [48, new IcePunch().name]],
  PINSIR: [[1, new ViseGrip().name], [1, new FocusEnergy().name], [9, new Bind().name], [17, new SeismicToss().name], [21, new Harden().name], [25, new Revenge().name], [29, new Guillotine().name], [33, new StormThrow().name], [37, new Slash().name], [41, new Thrash().name], [45, new Superpower().name], [49, new SwordsDance().name]],
  TAUROS: [[1, new Tackle().name], [1, new TailWhip().name], [1, new Rage().name], [1, new HornAttack().name], [21, new Stomp().name], [28, new Pursuit().name], [35, new ScaryFace().name], [44, new Rest().name], [51, new DoubleEdge().name], [58, new GigaImpact().name]],
  MAGIKARP: [[1, new Splash().name], [15, new Tackle().name], [30, new Flail().name]],
  GYARADOS: [[1, new Thrash().name], [1, new Splash().name], [1, new Bite().name], [1, new Leer().name], [20, new DragonRage().name], [25, new Leer().name], [30, new HyperBeam().name], [35, new Bite().name], [40, new DragonDance().name], [45, new AquaTail().name], [50, new Blizzard().name], [55, new HyperBeam().name]],
  EEVEE: [[1, new Tackle().name], [1, new TailWhip().name], [8, new HelpingHand().name], [15, new SandAttack().name], [22, new Growl().name], [29, new QuickAttack().name], [36, new Bite().name], [43, new BatonPass().name], [50, new LastResort().name]],
  VAPOREON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new HelpingHand().name], [1, new WaterGun().name], [1, new QuickAttack().name], [1, new Bite().name], [36, new AuroraBeam().name], [44, new AcidArmor().name], [51, new HydroPump().name], [58, new Haze().name]],
  JOLTEON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new HelpingHand().name], [1, new ThunderShock().name], [1, new QuickAttack().name], [1, new Bite().name], [36, new PinMissile().name], [44, new Agility().name], [51, new Thunder().name], [58, new LightScreen().name]],
  FLAREON: [[1, new Tackle().name], [1, new TailWhip().name], [1, new HelpingHand().name], [1, new Ember().name], [1, new QuickAttack().name], [1, new Bite().name], [36, new FireSpin().name], [44, new ScaryFace().name], [51, new Flamethrower().name], [58, new Smog().name]],
  PORYGON: [[1, new Tackle().name], [1, new Conversion().name], [1, new Sharpen().name], [4, new Psybeam().name], [12, new Recover().name], [19, new Agility().name], [26, new TriAttack().name], [33, new ThunderWave().name], [40, new LockOn().name], [47, new ZapCannon().name]],
  OMANYTE: [[1, new WaterGun().name], [1, new Withdraw().name], [13, new HornAttack().name], [19, new Leer().name], [28, new MudShot().name], [37, new Protect().name], [46, new AncientPower().name], [55, new RockBlast().name], [64, new HydroPump().name]],
  OMASTAR: [[1, new WaterGun().name], [1, new Withdraw().name], [1, new HornAttack().name], [1, new Leer().name], [1, new MudShot().name], [1, new Protect().name], [1, new AncientPower().name], [1, new RockBlast().name], [1, new HydroPump().name]],
  KABUTO: [[1, new Scratch().name], [1, new Harden().name], [13, new Absorb().name], [19, new Leer().name], [28, new MudShot().name], [37, new Protect().name], [46, new AncientPower().name], [55, new MegaDrain().name], [64, new AquaJet().name]],
  KABUTOPS: [[1, new Scratch().name], [1, new Harden().name], [1, new Absorb().name], [1, new Leer().name], [1, new MudShot().name], [1, new Protect().name], [1, new AncientPower().name], [1, new MegaDrain().name], [1, new AquaJet().name]],
  AERODACTYL: [[1, new WingAttack().name], [1, new Agility().name], [1, new Bite().name], [1, new ScaryFace().name], [25, new AncientPower().name], [33, new Crunch().name], [41, new TakeDown().name], [49, new Supersonic().name], [57, new HyperBeam().name]],
  SNORLAX: [[1, new Tackle().name], [1, new Amnesia().name], [1, new DefenseCurl().name], [1, new Lick().name], [9, new Rest().name], [17, new Yawn().name], [25, new BodySlam().name], [33, new SleepTalk().name], [41, new BellyDrum().name], [49, new Snore().name], [57, new Block().name], [65, new HyperBeam().name]],
  ARTICUNO: [[1, new Gust().name], [1, new PowderSnow().name], [1, new Mist().name], [1, new IceShard().name], [13, new MindReader().name], [25, new AncientPower().name], [37, new Agility().name], [49, new IceBeam().name], [61, new Reflect().name], [73, new Hail().name], [85, new Blizzard().name]],
  ZAPDOS: [[1, new Peck().name], [1, new ThunderShock().name], [1, new ThunderWave().name], [1, new LightScreen().name], [13, new AncientPower().name], [25, new Charge().name], [37, new Agility().name], [49, new Thunderbolt().name], [61, new RainDance().name], [73, new DrillPeck().name], [85, new Thunder().name]],
  MOLTRES: [[1, new WingAttack().name], [1, new Ember().name], [1, new FireSpin().name], [1, new Leer().name], [13, new AncientPower().name], [25, new Agility().name], [37, new Endure().name], [49, new Flamethrower().name], [61, new SunnyDay().name], [73, new AirSlash().name], [85, new FireBlast().name]],
  DRATINI: [[1, new Wrap().name], [1, new Leer().name], [1, new ThunderWave().name], [11, new DragonRage().name], [20, new Slam().name], [30, new Agility().name], [40, new DragonTail().name], [50, new AquaTail().name], [60, new DragonDance().name]],
  DRAGONAIR: [[1, new Wrap().name], [1, new Leer().name], [1, new ThunderWave().name], [1, new DragonRage().name], [20, new Slam().name], [30, new Agility().name], [40, new DragonTail().name], [50, new AquaTail().name], [60, new DragonDance().name], [70, new HyperBeam().name]],
  DRAGONITE: [[1, new Wrap().name], [1, new Leer().name], [1, new ThunderWave().name], [1, new DragonRage().name], [1, new Slam().name], [1, new Agility().name], [1, new DragonTail().name], [1, new AquaTail().name], [1, new DragonDance().name], [55, new ExtremeSpeed().name], [70, new HyperBeam().name]],
  MEWTWO: [[1, new Confusion().name], [1, new Disable().name], [1, new Mist().name], [1, new Safeguard().name], [11, new PsychUp().name], [11, new Swift().name], [21, new FutureSight().name], [21, new Amnesia().name], [31, new Recover().name], [31, new Barrier().name], [41, new Psychic().name], [41, new PsychUp().name], [51, new Mist().name], [51, new MeFirst().name], [61, new PsychUp().name], [61, new HyperBeam().name], [71, new Safeguard().name]],
  MEW: [[1, new Pound().name], [10, new Transform().name], [20, new MegaPunch().name], [30, new Metronome().name], [40, new Psychic().name]],
};
