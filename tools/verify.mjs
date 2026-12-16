// Verify PORCELAIN REGATTA counts, decision arithmetic and bot
// finish rate from the same campaign data the game renders.
// Run: node tools/verify.mjs
import { TOTALS, TOOLS, KEEPER_KINDS, CROSSINGS, LOCK_NAMES, TIDES,
  PRIZE, GATE_LINE, START, gateOutcome, applyTool, simulateCrossing,
  botCampaign } from '../game/campaign.js';
let n = 0;
const ok = (cond, label) => { n++; if (!cond) { console.error('FAIL', label); process.exit(1); } };

ok(TOTALS.locks === 56 && LOCK_NAMES.length === 56, '56 locks');
ok(new Set(LOCK_NAMES).size === 56, 'lock names unique');
ok(TOTALS.tides === 4 && TIDES.length === 4, '4 tides');
ok(TOTALS.crossings === 224 && CROSSINGS.length === 224, '56x4=224 crossings');
ok(TOTALS.crossings > 192, 'leaps MISTLINE 192 and INKPAW 112');
ok(TOTALS.marks === 672 && TOTALS.marks > 576, '672 glaze marks leaps 576/336');
ok(TOTALS.kinds === 9 && KEEPER_KINDS.length >= 8, '9 keeper kinds');
ok(TOTALS.tools === 8 && TOOLS.length >= 7, '8 priced tools');
const classes = new Set(TOOLS.map(t => t.cls));
for (const cls of ['route', 'stake', 'forecast', 'bribe', 'wait'])
  ok(classes.has(cls), 'priced class present: ' + cls);
ok(TOTALS.keepers === CROSSINGS.reduce((s, c) => s + c.keepers, 0), 'keeper sum');
ok(TOTALS.bollards === CROSSINGS.reduce((s, c) => s + c.bollards, 0), 'bollard sum');
ok(TOTALS.keepers > 1712, 'keeper scale ' + TOTALS.keepers);
ok(TOTALS.bollards > 5500, 'bollard scale ' + TOTALS.bollards);
for (const c of CROSSINGS) {
  ok(c.keepers >= 7 && c.keepers <= 11, 'crossing keepers ' + c.id);
  ok(c.bollards >= 24 && c.bollards <= 33, 'crossing bollards ' + c.id);
  ok(c.marks === 3, 'crossing marks ' + c.id);
  ok(c.suspicion >= 32 && c.suspicion <= 58, 'crossing suspicion ' + c.id);
}
for (const w of KEEPER_KINDS) ok(w.name && w.tell && w.beat, 'kind ' + w.name);
for (const t of TOOLS) {
  ok(t.price !== 0 && t.gain && t.cost, 'tool priced with cost ' + t.name);
  const after = applyTool(START.purse, START.suspicion, t);
  ok(after && after.purse === START.purse - t.price, 'tool purse ' + t.name);
  ok(after.suspicion === START.suspicion + t.suspicion, 'tool suspicion ' + t.name);
}
ok(applyTool(50, 57, TOOLS[0]) === null, 'purse cannot overspend the $96 screen');
ok(applyTool(526, 57, TOOLS[6]).purse === 600, 'postcards add $74 wages');
ok(START.suspicion + TOOLS[0].suspicion === 70, 'screen lands 70%, under the line');
ok(START.suspicion + TOOLS[0].suspicion < GATE_LINE, 'screen alone stays under 78%');
ok(START.suspicion + TOOLS[0].suspicion + TOOLS[6].suspicion >= GATE_LINE,
  'screen + postcard sales together cross the line: tools interact');
ok(START.suspicion + TOOLS[3].suspicion === 46, 'banking buys back to 46%');
ok(gateOutcome({ suspicion: 57, inGlare: true }).delta === -PRIZE,
  'blind gate-cross loses the $1,040 swan');
ok(gateOutcome({ suspicion: 78, inGlare: false }).caught, 'at 78% is caught');
ok(!gateOutcome({ suspicion: 77, inGlare: false }).caught,
  '77% with glare blocked: through');
ok(START.crossing === 107 && START.crossing / TOTALS.crossings > 0.45 &&
   START.crossing / TOTALS.crossings < 0.55, 'live state 107/224, mid-campaign');

const probe = CROSSINGS[106];
const plain = simulateCrossing(probe, [0]);
const tarred = simulateCrossing(probe, [0, 5]);
ok(tarred.cost === 82 && plain.cost === 96,
  'tarred winch reprices screen: $82 all-in vs $96 plain');
const banked = simulateCrossing(probe, [3]);
ok(banked.crack === undefined || banked.crack < 100, 'banked swan does not shatter');

const bot = botCampaign();
ok(bot.total === 224, 'bot ran all 224 crossings');
ok(bot.rate > 0.8, 'bot finish rate measured ' + bot.rate.toFixed(3));
ok(bot.purse >= 0, 'bot purse never negative, ends $' + bot.purse);
console.log('verify OK —', n, 'asserts ·', TOTALS.crossings, 'crossings ·',
  TOTALS.marks, 'glaze marks ·', TOTALS.keepers, 'keepers ·', TOTALS.kinds,
  'kinds ·', TOTALS.tools, 'tools ·', TOTALS.bollards, 'bollards');
console.log('bot campaign — finished', bot.finished + '/' + bot.total,
  '(' + (bot.rate * 100).toFixed(1) + '%) · net tool spend $' + bot.spent,
  '· purse $526 -> $' + bot.purse, '· failed crossings:', bot.fails.join(',') || 'none');
