# PORCELAIN REGATTA

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm16-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm16-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Raise the $96 canvas screen or bank the swan for $34, or cross
the open gate and lose the $1,040 porcelain swan to Lockmaster
Vane.**

A noon canal stealth game: **56 locks x 4 tides = 224 crossings,
672 glaze marks, 2,064 keepers of 9 kinds, 8 priced tools, 6,387
iron bollards** (summed from the campaign data by
`tools/verify.mjs`, never typed twice). You carry **Vane's $1,040
porcelain swan** along the towpath to the regatta barge. Two
clocks run at once: suspicion climbs in the gate glare, and the
glaze **cracks in sun and towpath vibration** — bank it in a dry
dock to pause the crack clock, or carry it and race both clocks.
At crossing 107 of 224, suspicion is 57%, crack is 41%, your
purse holds $526, and Vane's windlass clicks twice at the far
gate. His line is 78%.

Every way past is priced against the same purse, which cannot
overspend: **raise the canvas screen $96** (blocks the glare,
flap lifts suspicion +13% to 70%, next screen +$16), **bribe the
lock boy $58** (borrowed cap halves exposure; he talks +5%, next
bribe +$11), **forecast the sluice surge, stake $44** (cross
inside the surge spray and the stake pays +$125; let it pass and
the stake is gone), **bank in the dry dock $34** (crack pauses,
suspicion -11%, but tide slack shrinks), **side-pound tunnel
$79** (under-bridge, skips the open gate, exit 21m farther),
**tar the screen winch $82** (next screen rises silent and
free), **sell canal postcards for +$74 wages** (+12% seen, wage
decays $15 a sale), or **hold for the coal barge $48** (hull
screens you, -6%, tide rises). Tools interact: screen + postcard
sales together reach 82%, past the 78% line. Or **cross now for
$0**: lit in the glare, or at 78%+, is caught by construction
and the whole $1,040 is Vane's — blind pressing loses, and
waiting in the sun shatters the glaze. A headless bot that
searches all 256 tool subsets per crossing, with prices
escalating per use, finishes 196/224 crossings (87.5%), spends
$6,156 net, and ends with $250 of the $526 purse: the economy is
measured, not claimed.

Play: WASD or arrows move, 1 screen, 2 bribe boy, 3 forecast
surge, 4 bank swan, 5 tunnel, 6 tar winch, 7 sell postcards,
8 hold for barge, E cross at the gate, R restart. Serve the
folder and open `game/index.html` in a desktop browser; no
network, no build. Verify counts, decision arithmetic and the
bot campaign with `node tools/verify.mjs`.
