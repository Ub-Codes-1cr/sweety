const VISUAL_ITEMS = [
  { type: 'img', src: '/images/hero-glucose.jpg', label: 'Glucose Tracking' },
  { type: 'img', src: '/images/feature-privacy.jpg', label: 'Private & Encrypted' },
  { type: 'badge', title: 'Morning', value: '95 mg/dL', color: '#007aff' },
  { type: 'badge', title: 'After Breakfast', value: '128 mg/dL', color: '#34c759' },
  { type: 'badge', title: 'After Lunch', value: '134 mg/dL', color: '#34c759' },
  { type: 'badge', title: 'After Dinner', value: '122 mg/dL', color: '#007aff' },
  { type: 'badge', title: 'Target Range', value: '70–180', color: '#5856d6' },
  { type: 'badge', title: 'Daily Cap', value: '4 Slots', color: '#ff9500' },
  { type: 'badge', title: 'MTD Report', value: 'Instant', color: '#007aff' },
  { type: 'badge', title: 'CSV Export', value: '1-Tap', color: '#34c759' },
];

export default function VisualStrip() {
  return (
    <div className="visual-strip" aria-label="Sweety visual highlights">
      {VISUAL_ITEMS.map((item, idx) => (
        <div key={idx} className="visual-tile">
          {item.type === 'img' ? (
            <img src={item.src} alt={item.label} className="visual-tile-img" />
          ) : (
            <div className="visual-tile-badge" style={{ borderColor: item.color }}>
              <span className="visual-tile-value" style={{ color: item.color }}>
                {item.value}
              </span>
            </div>
          )}
          <span className="visual-tile-label">{item.type === 'img' ? item.label : item.title}</span>
        </div>
      ))}
    </div>
  );
}
