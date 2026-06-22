// Placeholder ad unit. Once you have an AdSense account, replace the contents
// of this div with your <ins class="adsbygoogle"> tag and call
// (adsbygoogle = window.adsbygoogle || []).push({}) after mount.
// Keeping it as one shared component means you only update ad code in one place.

export default function AdSlot({ label = 'Advertisement', height = 100 }) {
  return (
    <div style={{ ...styles.slot, minHeight: height }}>
      <span style={styles.label}>{label}</span>
    </div>
  );
}

const styles = {
  slot: {
    width: '100%',
    border: '1px dashed var(--line)',
    borderRadius: 8,
    background: 'var(--paper-dim)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
};
