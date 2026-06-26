import { PALETTE } from '../theme';
import type { Section } from '../types';

interface Props {
  section: Section;
  isActive: boolean;
  isDone: boolean;
  todayPronTopic: string;
  onClick: () => void;
}

export function SectionCard({ section, isActive, isDone, todayPronTopic, onClick }: Props) {
  const { color, icon, id, title, type, duration, exercises } = section;
  return (
    <button
      onClick={onClick}
      style={{
        background: isActive ? PALETTE.card : PALETTE.surface,
        border: `1.5px solid ${isActive ? color : PALETTE.border}`,
        borderRadius: 14,
        padding: '14px 16px',
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
        outline: 'none',
        transition: 'all 0.2s',
        boxShadow: isActive ? `0 0 0 1px ${color}33` : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 11,
          background: `${color}18`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, flexShrink: 0,
          border: isDone ? `1.5px solid ${color}55` : '1.5px solid transparent',
        }}>
          {isDone ? '✅' : icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, fontSize: 14, color: isDone ? PALETTE.muted : PALETTE.text }}>
              {title}
            </span>
            <span style={{
              fontSize: 9, fontWeight: 700, letterSpacing: 1,
              background: `${color}22`, color,
              padding: '2px 7px', borderRadius: 20, textTransform: 'uppercase',
            }}>
              {type}
            </span>
          </div>
          {id === 'pronunciation' && (
            <div style={{ fontSize: 11, color, marginTop: 2, fontWeight: 600 }}>
              Today: {todayPronTopic}
            </div>
          )}
          <div style={{ fontSize: 11, color: PALETTE.muted, marginTop: 1 }}>
            {duration} min · {exercises.length} exercises
          </div>
        </div>
        <div style={{
          width: 7, height: 7, borderRadius: '50%',
          background: isDone ? PALETTE.green : isActive ? color : PALETTE.border,
          flexShrink: 0,
        }} />
      </div>
    </button>
  );
}
