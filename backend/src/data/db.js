import { JSONFilePreset } from 'lowdb/node';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbFile = path.join(__dirname, '..', 'data', 'db.json');

const defaultData = {
  users: [],       // { id, name, email, passwordHash, createdAt }
  numbers: [],      // { id, number, reportCount, categories: {scam, telemarketer, fraud, robocall, delivery, other}, spamScore, createdAt }
  reports: [],      // { id, numberId, userId, category, comment, name, createdAt }
  alertSubs: []      // { id, userId, number } -- users wanting notified if a number gets reported
};

export const db = await JSONFilePreset(dbFile, defaultData);

export async function persist() {
  await db.write();
}
