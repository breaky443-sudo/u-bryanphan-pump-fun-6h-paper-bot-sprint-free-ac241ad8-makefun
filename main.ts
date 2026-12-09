// Chase + dip bot for the pump.fun 6H paper-trading sprint.
// See strategy.ts for the design. Pure paper trading, no real money, no network, no keys.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
