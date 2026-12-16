function makeTileSvg(title, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="140" viewBox="0 0 240 140"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity="0.18"/><stop offset="100%" stop-color="${color}" stop-opacity="0.04"/></linearGradient></defs><rect width="240" height="140" rx="16" fill="url(#g)"/><circle cx="120" cy="56" r="24" fill="${color}" fill-opacity="0.16"/><path d="M120 40c-6 8-11 14-11 20a11 11 0 0 0 22 0c0-6-5-12-11-20z" fill="${color}"/><text x="120" y="108" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="14" font-weight="700" fill="${color}">${title}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const ALL_ITEMS = [
  { src: '/images/hero-glucose.jpg', label: 'Glucose Tracking' },
  { src: '/images/feature-privacy.jpg', label: 'Private & Encrypted' },
  { src: makeTileSvg('95 mg/dL', '#007aff'), label: 'Morning' },
  { src: makeTileSvg('128 mg/dL', '#34c759'), label: 'After Breakfast' },
  { src: makeTileSvg('134 mg/dL', '#34c759'), label: 'After Lunch' },
  { src: makeTileSvg('122 mg/dL', '#007aff'), label: 'After Dinner' },
  { src: makeTileSvg('70–180', '#5856d6'), label: 'Target Range' },
  { src: makeTileSvg('4 Slots', '#ff9500'), label: 'Daily Cap' },
  { src: makeTileSvg('Instant', '#007aff'), label: 'MTD Report' },
  { src: makeTileSvg('1-Tap', '#34c759'), label: 'CSV Export' },
  { src: makeTileSvg('30 Days', '#5856d6'), label: 'Monthly Trend' },
  { src: makeTileSvg('112 avg', '#007aff'), label: 'Weekly Avg' },
  { src: makeTileSvg('44px', '#34c759'), label: 'Touch Targets' },
  { src: makeTileSvg('JWT Auth', '#5856d6'), label: 'Session Security' },
  { src: makeTileSvg('Postgres', '#007aff'), label: 'Cloud Sync' },
  { src: makeTileSvg('StandBy', '#ff9500'), label: 'Desk Mode' },
  { src: makeTileSvg('Search', '#007aff'), label: 'Quick Filter' },
  { src: makeTileSvg('Edit', '#5856d6'), label: 'Inline Update' },
  { src: makeTileSvg('Delete', '#ff3b30'), label: 'Safe Remove' },
  { src: makeTileSvg('Share', '#34c759'), label: 'Doctor Export' },
  { src: makeTileSvg('Print', '#007aff'), label: 'PDF Summary' },
  { src: makeTileSvg('Fasting', '#34c759'), label: 'AM Baseline' },
  { src: makeTileSvg('Post-Meal', '#ff9500'), label: 'Peak Check' },
  { src: makeTileSvg('Zero Ads', '#5856d6'), label: 'Clean UI' },
  { src: makeTileSvg('100% Yours', '#007aff'), label: 'Data Ownership' },
];

export default function VisualStrip({ count = 25 }) {
  const items = ALL_ITEMS.slice(0, count);
  return (
    <div className="visual-strip" aria-label="Sweety visual highlights">
      {items.map((item, idx) => (
        <div key={idx} className="visual-tile">
          <img src={item.src} alt={item.label} className="visual-tile-img" />
          <span className="visual-tile-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
