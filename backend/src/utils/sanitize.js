// Strips anything that looks like HTML/script content from user input before it
// ever reaches storage. We render these values as plain text in React (which
// escapes by default), but sanitizing at the boundary means the data is safe
// even if it's ever exported, emailed, or rendered somewhere that doesn't
// auto-escape -- defense in depth, not reliance on a single layer.

export function sanitizeText(value, maxLength = 500) {
  if (value === null || value === undefined) return '';
  let str = String(value);

  // Strip any tag-like content entirely rather than trying to allow a "safe" subset.
  str = str.replace(/<[^>]*>/g, '');
  // Neutralize anything that still looks like an event handler or script scheme.
  str = str.replace(/javascript:/gi, '');
  str = str.replace(/on\w+\s*=/gi, '');

  str = str.trim().slice(0, maxLength);
  return str;
}

export function sanitizeName(value) {
  const cleaned = sanitizeText(value, 60);
  // Names: letters (incl. common Urdu/Sindhi unicode ranges), spaces, basic punctuation only.
  return cleaned.replace(/[^a-zA-Z\u0600-\u06FF\u0750-\u077F\s.'-]/g, '').trim();
}
