'use client';

export default function AnnounceBar() {
  const msgs = [
    'FREE SHIPPING ACROSS RU / WORLDWIDE FROM €180',
    'DROP 03 — RELEASING 04.05.26 @ 18:00 MSK',
    'NEW ARCHIVE: FW26 AVAILABLE IN-STORE MOSCOW · ST. PETERSBURG',
    'STUDENT 10% — VERIFY WITH STUDENT ID',
  ];
  const all = [...msgs, ...msgs];

  return (
    <div className="announce">
      <div className="announce-track">
        {all.map((m, i) => <span key={i}>{m}</span>)}
        {all.map((m, i) => <span key={`b${i}`}>{m}</span>)}
      </div>
    </div>
  );
}
