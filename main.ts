// Hot-launch scalp for the Pump.fun Replay Sprint (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts
// and the protocol in the vendored SDK shim (vendor/makefun-bot.ts, a
// byte-identical copy of the kit's sdk/ts file).
//
// The bot buys only hot launches in their first 10 slots (real SOL 5+,
// price already up 60-300%, 5+ distinct buyers, creator not dumping), one
// 0.2 SOL bite each, and scalps them: full exit at +5%, stop at -12%,
// out after 10 slots no matter what. Tuned on the dev window with the
// local simulator (+0.63 SOL over 205 coins, max drawdown 1.8%).

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
