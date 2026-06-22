// Normalizes phone numbers so "+92 300 1234567", "03001234567", "0300-1234567"
// all map to the same record. This is the single most important utility in the app --
// without consistent normalization, the same number gets split into many records
// and the whole reporting system becomes useless.

export function normalizeNumber(raw) {
  if (!raw) return null;
  let cleaned = String(raw).trim().replace(/[\s\-().]/g, '');

  // Convert Pakistani local format (03XXXXXXXXX) to E.164 (+923XXXXXXXXX)
  if (/^0\d{10}$/.test(cleaned)) {
    cleaned = '+92' + cleaned.slice(1);
  }
  // Already has country code without plus, e.g. 923001234567
  else if (/^92\d{10}$/.test(cleaned)) {
    cleaned = '+' + cleaned;
  }
  // Already E.164-ish
  else if (/^\+\d{8,15}$/.test(cleaned)) {
    // keep as is
  }
  // Generic fallback: strip everything but leading + and digits
  else {
    cleaned = cleaned.replace(/[^\d+]/g, '');
    if (cleaned && !cleaned.startsWith('+') && cleaned.length >= 11) {
      cleaned = '+' + cleaned;
    }
  }
  return cleaned || null;
}

export function isValidNumber(normalized) {
  return !!normalized && /^\+\d{8,15}$/.test(normalized);
}

export function maskNumber(normalized) {
  if (!normalized) return '';
  return normalized.slice(0, -4).replace(/\d/g, '*') + normalized.slice(-4);
}
