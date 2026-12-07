import { Router } from 'express';
import { webhookCallback } from 'grammy';
import config from '../config/default.js';
import { getBot } from '../core/bot.js';

const router = Router();

router.get('/info', (_req, res) => {
  const bot = getBot();
  res.json({
    username: bot?.isInited() ? bot.botInfo.username : null,
    webAppUrl: config.webAppUrl || null,
    mode: config.bot.mode,
  });
});

let handleUpdate = null;

router.post('/webhook', (req, res, next) => {
  const bot = getBot();
  if (config.bot.mode !== 'webhook' || !bot) return res.sendStatus(404);
  handleUpdate ??= webhookCallback(bot, 'express', { secretToken: config.bot.webhookSecret || undefined });
  return handleUpdate(req, res, next);
});

export default router;
