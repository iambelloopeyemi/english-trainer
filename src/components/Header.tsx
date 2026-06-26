import { PALETTE } from '../theme';

interface Props {
  doneCount: number;
  totalCount: number;
  minsLeft: number;
  today: string;
  todayPronTopic: string;
  dayIndex: number;
}

export function Header({ doneCount, totalCount, minsLeft, today, todayPronTopic, dayIndex }: Props) {
  return (
    <div style={{
      background: PALETTE.surface,
      borderBottom: `1px solid ${PALETTE.border}`,
      padding: '18px 20px 14px',
      position: 'sticky',
      top: 0,
      zIndex: 10,
    }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: 2, color: PALETTE.muted, textTransform: 'uppercase', marginBottom: 3 }}>
              Daily Trainer
            </div>
            <div style={{ fontSize: 21, fontWeight: 800, letterSpacing: -0.5 }}>English in 30 min</div>
            <div style={{ fontSize: 11, color: PALETTE.muted, marginTop: 2 }}>{today}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: PALETTE.accent }}>
              {doneCount}/{totalCount}
            </div>
            <div style={{ fontSize: 11, color: PALETTE.muted }}>{minsLeft} min left</div>
          </div>
        </div>
        <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span style={{
            fontSize: 11,
            background: '#FF7C6E22', color: '#FF7C6E',
            padding: '3px 10px', borderRadius: 20, fontWeight: 600,
          }}>
            🎯 Today: {todayPronTopic}
          </span>
          <span style={{
            fontSize: 11,
            background: '#A78BFF22', color: '#A78BFF',
            padding: '3px 10px', borderRadius: 20, fontWeight: 600,
          }}>
            Day {dayIndex}
          </span>
        </div>
        <div style={{
          marginTop: 12, height: 3,
          background: PALETTE.border,
          borderRadius: 4, overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', borderRadius: 4,
            background: `linear-gradient(90deg, ${PALETTE.accent}, ${PALETTE.green})`,
            width: `${(doneCount / totalCount) * 100}%`,
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>
    </div>
  );
}
