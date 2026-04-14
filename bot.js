import 'dotenv/config';
import { Bot } from '@maxhub/max-bot-api';

const BOT_TOKEN = process.env.BOT_TOKEN;

if (!BOT_TOKEN) throw new Error('Не найден BOT_TOKEN');

const bot = new Bot(BOT_TOKEN);

bot.start();
console.log('MAX bot started');
