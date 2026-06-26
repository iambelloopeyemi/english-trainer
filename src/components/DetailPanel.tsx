import { PALETTE } from '../theme';
import type { Section } from '../types';
import { useTimer } from '../hooks/useTimer';
import { TimerWidget } from './TimerWidget';
import { ExerciseCard } from './ExerciseCard';

interface Props {
  section: Section;
  isDone: boolean;
  todayPronTopic: string;
  onMarkDone: () => void;
}

export function DetailPanel({ section, isDone, todayPronTopic, onMarkDone }: Props) {
  const totalSecs = section.duration * 60;
  const { seconds, running, toggle, reset } = useTimer(totalSecs, onMarkDone);
  const { color, icon, label, title, instruction, id, exercises } = section;

  return (
    <div style={{
      marginTop: 20,
      background: PALETTE.card,
      borderRadius: 18,
      border: `1.5px solid ${color}44`,
      overflow: 'hidden',
      boxShadow: `0 8px 32px ${color}18`,
    }}>
      <div style={{
        padding: '18px 18px 14px',
        borderBottom: `1px solid ${PALETTE.border}`,
        background: `linear-gradient(135deg, ${color}12 0%, transparent 100%)`,
      }}>
        <div style={{ fontSize: 10, color, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 }}>
          {icon} {label}
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, color: PALETTE.text }}>{title}</div>
        {id === 'pronunciation' && (
          <div style={{ fontSize: 12, color, fontWeight: 600, marginTop: 3 }}>
            Today's theme: {todayPronTopic}
          </div>
        )}
        <div style={{ fontSize: 12, color: PALETTE.muted, marginTop: 4, lineHeight: 1.5 }}>
          {instruction}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
          <TimerWidget seconds={seconds} total={totalSecs} color={color} />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              onClick={toggle}
              style={{
                background: color, color: '#fff', border: 'none',
                borderRadius: 10, padding: '9px 20px',
                fontWeight: 700, fontSize: 13, cursor: 'pointer',
              }}
            >
              {running ? '⏸ Pause' : seconds === 0 ? '↺ Restart' : '▶ Start'}
            </button>
            <button
              onClick={reset}
              style={{
                background: PALETTE.surface, color: PALETTE.muted,
                border: `1px solid ${PALETTE.border}`,
                borderRadius: 10, padding: '9px 14px',
                fontWeight: 600, fontSize: 12, cursor: 'pointer',
              }}
            >
              Reset
            </button>
            {!isDone && (
              <button
                onClick={onMarkDone}
                style={{
                  background: `${PALETTE.green}22`, color: PALETTE.green,
                  border: `1px solid ${PALETTE.green}44`,
                  borderRadius: 10, padding: '9px 14px',
                  fontWeight: 600, fontSize: 12, cursor: 'pointer',
                }}
              >
                ✓ Done
              </button>
            )}
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {exercises.map((ex, i) => (
          <ExerciseCard key={ex.name} exercise={ex} index={i} color={color} />
        ))}
      </div>
    </div>
  );
}
