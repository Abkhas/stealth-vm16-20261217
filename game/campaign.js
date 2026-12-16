// PORCELAIN REGATTA — campaign data and decision arithmetic.
// One source of truth: canvas, screenshots and tools/verify.mjs
// all read these numbers; nothing is typed twice.
//
// Noon on the canal. You carry Lockmaster Vane's $1,040 porcelain
// swan along the towpath, lock by lock, to the regatta barge.
// Suspicion climbs in the open gate glare; the swan's glaze
// CRACKS under sun and towpath vibration. Bank it in a dry dock
// to pause the crack clock, or carry it and race both clocks.
// Cross the open gate lit, or at 78% suspicion, and Vane takes
// the whole $1,040. Wait in the sun and the glaze shatters.

export const PRIZE = 1040;       // porcelain swan, lost whole on a catch
export const GATE_LINE = 78;     // suspicion % at which Vane reads you
export const START = { crossing: 107, suspicion: 57, purse: 526, crack: 41 };
export const CRACK_LINE = 100;   // crack % at which the glaze shatters

const LOCK_A = ['Alder', 'Bramble', 'Copper', 'Dunlin', 'Elder',
  'Fenwick', 'Gorse', 'Heron', 'Ivy', 'Juniper', 'Kestrel',
  'Larch', 'Marlin', 'Nettle', 'Osprey', 'Poplar', 'Quill',
  'Rowan', 'Sorrel', 'Tern', 'Umber', 'Vetch', 'Willow',
  'Yarrow', 'Zephyr', 'Amber', 'Birch', 'Cinder'];
const LOCK_B = ['Lock', 'Stair'];
export const LOCK_NAMES = LOCK_A.flatMap(a => LOCK_B.map(b => `${a} ${b}`));
export const TIDES = ['Slack Water', 'Sluice Bell', 'Gate Glare', 'Regatta Horn'];

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export const CROSSINGS = [];
{
  const r = rng(2026121705);
  let id = 0;
  for (let h = 0; h < LOCK_NAMES.length; h++) {
    for (let d = 0; d < TIDES.length; d++) {
      id++;
      CROSSINGS.push({
        id, lock: LOCK_NAMES[h], tide: TIDES[d],
        marks: 3,                                   // glaze marks per crossing
        keepers: 7 + Math.floor(r() * 5),           // 7..11 keepers & boys
        bollards: 24 + Math.floor(r() * 10),        // 24..33 iron bollards
        suspicion: 32 + Math.floor(r() * 27),       // 32..58% at slack water
        sweep: 7 + r() * 6,                         // gate-glare period, s
        phase: r() * Math.PI * 2,
        surgeAt: 4 + r() * 14,                      // sluice surge, s in
        coverAt: 18 + Math.floor(r() * 40),         // willow-cover span
        par: 13 + Math.floor(r() * 5),              // seconds before the horn
      });
    }
  }
}

export const KEEPER_KINDS = [
  { name: 'Lockmaster Vane', tell: 'windlass clicks twice before he turns', beat: 'freeze at the second click' },
  { name: 'Gate Glare', tell: 'white water blooms 1.2s before the glare swings', beat: 'cross on the bloom, not the glare' },
  { name: 'Lock Boy', tell: 'bucket clanks on his rounds', beat: 'bribe him, or move with the clank' },
  { name: 'Sluice Wife', tell: 'paddle gear groans before the surge', beat: 'her groan masks one towpath step' },
  { name: 'Postcard Seller', tell: 'till snaps shut at each sale', beat: 'sell postcards under the snap' },
  { name: 'Bargee', tell: 'tiller creaks at every bend', beat: 'cross the bend on the creak' },
  { name: 'Dry-Dock Keeper', tell: 'chain rattles before the dock gate', beat: 'bank the swan on the rattle' },
  { name: 'Regatta Judge', tell: 'horn coughs once before it blows', beat: 'still hands while the horn coughs' },
  { name: 'Towpath Constable', tell: 'boots squeak on wet stone', beat: 'move only while the boots squeak' },
];

// Eight priced tools, one purse. price < 0 earns. Bank-vs-carry is
// tool 4: banking pauses crack and cools suspicion but burns par.
export const TOOLS = [
  { key: '1', cls: 'route', name: 'RAISE THE CANVAS SCREEN', price: 96, suspicion: 13,
    gain: 'screen blocks the gate glare 14s', cost: 'canvas flap +13% to 70%, next screen +$16' },
  { key: '2', cls: 'bribe', name: 'BRIBE THE LOCK BOY', price: 58, suspicion: 5,
    gain: 'borrowed cap, exposure rate halved', cost: 'he talks +5%, next bribe +$11' },
  { key: '3', cls: 'forecast', name: 'FORECAST THE SLUICE SURGE', price: 44, suspicion: 2,
    gain: 'stake $44: surge timed, +$125 if you cross in it', cost: 'stake lost if the surge passes unused' },
  { key: '4', cls: 'wait', name: 'BANK IN THE DRY DOCK', price: 34, suspicion: -11,
    gain: 'swan banked: crack pauses, suspicion -11%', cost: 'par -25s of tide slack, next bank +$9' },
  { key: '5', cls: 'route', name: 'SIDE-POUND TUNNEL', price: 79, suspicion: 4,
    gain: 'under-bridge tunnel skips the open gate', cost: 'exit 21m farther, drips +4%' },
  { key: '6', cls: 'stake', name: 'TAR THE SCREEN WINCH', price: 82, suspicion: 3,
    gain: 'next canvas screen rises silent and free', cost: 'tar smell +3%, winch spent' },
  { key: '7', cls: 'stake', name: 'SELL CANAL POSTCARDS', price: -74, suspicion: 12,
    gain: '+$74 wages in the lock light', cost: '+12% seen, later bribes +$11' },
  { key: '8', cls: 'wait', name: 'HOLD FOR THE COAL BARGE', price: 48, suspicion: -6,
    gain: 'barge hull screens you, suspicion -6%', cost: 'tide rises while you hold, next hold +$7' },
];

export const TOTALS = {
  locks: LOCK_NAMES.length,
  tides: TIDES.length,
  crossings: CROSSINGS.length,
  marks: CROSSINGS.reduce((s, c) => s + c.marks, 0),
  keepers: CROSSINGS.reduce((s, c) => s + c.keepers, 0),
  bollards: CROSSINGS.reduce((s, c) => s + c.bollards, 0),
  kinds: KEEPER_KINDS.length,
  tools: TOOLS.length,
};

export function applyTool(purse, suspicion, tool) {
  if (tool.price > 0 && purse < tool.price) return null;
  return { purse: purse - tool.price, suspicion: suspicion + tool.suspicion };
}

export function gateOutcome({ suspicion, inGlare }) {
  const caught = inGlare || suspicion >= GATE_LINE;
  return { caught, delta: caught ? -PRIZE : 0 };
}

// Second-by-second crossing simulation, shared by the validator bot.
// Two clocks: suspicion climbs lit and uncovered; crack climbs
// whenever the swan is carried in sun and resets in sluice spray.
// Banking (4) starts crack at zero; the tarred winch (6) makes the
// screen (1) silent and free; forecast (3) pays only in the surge.
export function simulateCrossing(c, plan, prices) {
  const has = i => plan.includes(i);
  let suspicion = c.suspicion;
  let cost = 0;
  for (const i of plan) {
    const t = TOOLS[i];
    if (i === 0 && has(5)) continue;
    cost += prices ? prices[i] : t.price;
    suspicion += t.suspicion;
  }
  if (suspicion >= GATE_LINE) return { finished: false, cost, suspicion, why: 'read before crossing' };
  const rate = has(1) ? 4.2 : 8.4;
  const distance = has(4) ? 82 : 100;
  const par = c.par + (has(3) ? 6 : 0);
  let x = 0, t = 0, surgeUsed = false;
  let crack = has(3) ? 0 : 41;
  const dt = 0.1;
  while (x < distance && t < par) {
    const glare = 50 + 44 * Math.sin((2 * Math.PI * t) / c.sweep + c.phase);
    const lantern = 50 - 40 * Math.sin((2 * Math.PI * t * 1.7) / c.sweep + c.phase);
    const covered = (x >= c.coverAt && x <= c.coverAt + 22) ||
      (has(0) && x >= 55 && x <= 92) || (has(7) && x <= 45);
    const lit = !has(4) && !covered &&
      (Math.abs(x - glare) < 13 || Math.abs(x - lantern) < 7);
    const surge = t >= c.surgeAt && t <= c.surgeAt + 4;
    if (surge && x > 20) surgeUsed = true;
    const waitForSurge = has(2) && !surge && t < c.surgeAt && x > 30;
    if (!lit && !waitForSurge) x += 11 * dt;
    else if (lit && surge) x += 11 * dt;
    if (lit) suspicion += rate * dt * (surge ? 0.35 : 1);
    crack = surge ? Math.max(0, crack - 30 * dt) : crack + (lit ? 7.8 : 2.6) * dt;
    if (suspicion >= GATE_LINE) return { finished: false, cost, suspicion, why: 'read in the glare' };
    if (crack >= CRACK_LINE) return { finished: false, cost, suspicion, why: 'glaze shattered' };
    t += dt;
  }
  if (x < distance) return { finished: false, cost, suspicion, why: 'missed the horn' };
  const forecastPay = has(2) && surgeUsed ? 125 : 0;
  return { finished: true, cost: cost - forecastPay, suspicion, time: t, surgeUsed, crack };
}

export function botCampaign() {
  const ESC = [16, 11, 5, 9, 8, 10, 15, 7];
  const uses = TOOLS.map(() => 0);
  const priceOf = i => i === 6
    ? -Math.max(0, 74 - ESC[i] * uses[i])
    : TOOLS[i].price + ESC[i] * uses[i];
  let purse = START.purse, finished = 0, spent = 0;
  const fails = [];
  for (const c of CROSSINGS) {
    const prices = TOOLS.map((_, i) => priceOf(i));
    let best = null, bestPlan = null;
    for (let mask = 0; mask < 256; mask++) {
      const plan = TOOLS.map((_, i) => i).filter(i => mask & (1 << i));
      if (plan.includes(6) && prices[6] === 0) continue;
      const upfront = plan.reduce((s, i) =>
        s + (i === 0 && plan.includes(5) ? 0 : Math.max(0, prices[i])), 0);
      if (upfront > purse) continue;
      const r = simulateCrossing(c, plan, prices);
      if (r.finished && (!best || r.cost < best.cost)) { best = r; bestPlan = plan; }
    }
    if (best) {
      finished++;
      purse -= best.cost;
      spent += best.cost;
      purse += c.marks * 10;
      for (const i of bestPlan) uses[i]++;
    } else {
      fails.push(c.id);
    }
  }
  return { finished, total: CROSSINGS.length, purse, spent, fails, uses,
    rate: finished / CROSSINGS.length };
}
