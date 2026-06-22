import { db } from './data/db.js';
import { v4 as uuidv4 } from 'uuid';
import { normalizeNumber } from './utils/phone.js';

const samples = [
  { number: '03001234567', category: 'scam', comment: 'Called claiming to be from a bank, asked for OTP. Do not answer.' },
  { number: '03001234567', category: 'scam', comment: 'Same here, asked for ATM card details.' },
  { number: '03001234567', category: 'fraud', comment: 'Tried to get me to send money for a "prize".' },
  { number: '03219876543', category: 'telemarketer', comment: 'Insurance sales call, very persistent.' },
  { number: '03219876543', category: 'telemarketer', comment: 'Calls multiple times a day selling credit cards.' },
  { number: '03451112222', category: 'robocall', comment: 'Automated message about a fake delivery.' },
  { number: '03331234567', category: 'delivery', comment: 'Actually was a real courier, legit.' },
];

for (const s of samples) {
  const normalized = normalizeNumber(s.number);
  let record = db.data.numbers.find(n => n.number === normalized);
  if (!record) {
    record = { id: uuidv4(), number: normalized, createdAt: new Date().toISOString() };
    db.data.numbers.push(record);
  }
  db.data.reports.push({
    id: uuidv4(),
    numberId: record.id,
    userId: null,
    category: s.category,
    comment: s.comment,
    name: '',
    createdAt: new Date().toISOString()
  });
}

await db.write();
console.log(`Seeded ${samples.length} sample reports across ${new Set(samples.map(s => s.number)).size} numbers.`);
