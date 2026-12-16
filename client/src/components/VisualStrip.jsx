const LABELS = [
  'Glucose Tracking',
  'Private & Encrypted',
  'Morning',
  'After Breakfast',
  'After Lunch',
  'After Dinner',
  'Target Range',
  'Daily Cap',
  'MTD Report',
  'CSV Export',
  'Monthly Trend',
  'Weekly Avg',
  'Touch Targets',
  'Session Security',
  'Cloud Sync',
  'Desk Mode',
  'Quick Filter',
  'Inline Update',
  'Safe Remove',
  'Doctor Export',
  'PDF Summary',
  'AM Baseline',
  'Peak Check',
  'Clean UI',
  'Data Ownership',
];

const IMAGES = [
  '/images/hero-glucose.jpg',
  '/images/feature-privacy.jpg',
  '/images/feature-clock.jpg',
  '/images/feature-chart.jpg',
  '/images/feature-export.jpg',
  '/images/tile-moon.jpg',
  '/images/tile-target.jpg',
  '/images/tile-pills.jpg',
  '/images/tile-calendar.jpg',
  '/images/tile-droplet.jpg',
];

export default function VisualStrip({ count = 25 }) {
  const items = LABELS.slice(0, count).map((label, idx) => ({
    src: IMAGES[idx % IMAGES.length],
    label,
  }));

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
