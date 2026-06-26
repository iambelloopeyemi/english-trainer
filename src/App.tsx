import { useState } from 'react';
import { PALETTE } from './theme';
import { SCHEDULE, TODAY, TODAY_PRON_TOPIC, DAY_INDEX } from './data/schedule';
import { Header } from './components/Header';
import { SectionCard } from './components/SectionCard';
import { DetailPanel } from './components/DetailPanel';

export default function App() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const activeSection = activeId ? SCHEDULE.find(s => s.id === activeId) ?? null : null;
  const doneCount = completed.size;
  const minsLeft = SCHEDULE
    .filter(s => !completed.has(s.id))
    .reduce((sum, s) => sum + s.duration, 0);

  function markDone(id: string) {
    setCompleted(prev => new Set([...prev, id]));
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: PALETTE.bg,
      color: PALETTE.text,
      fontFamily: "'Inter','Segoe UI',sans-serif",
      paddingBottom: 60,
    }}>
      <Header
        doneCount={doneCount}
        totalCount={SCHEDULE.length}
        minsLeft={minsLeft}
        today={TODAY}
        todayPronTopic={TODAY_PRON_TOPIC}
        dayIndex={DAY_INDEX}
      />

      <div style={{ maxWidth: 520, margin: '0 auto', padding: '0 16px' }}>
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SCHEDULE.map(section => (
            <SectionCard
              key={section.id}
              section={section}
              isActive={activeId === section.id}
              isDone={completed.has(section.id)}
              todayPronTopic={TODAY_PRON_TOPIC}
              onClick={() => setActiveId(section.id)}
            />
          ))}
        </div>

        {activeSection ? (
          // key remounts DetailPanel on section change, cleanly resetting the timer
          <DetailPanel
            key={activeSection.id}
            section={activeSection}
            isDone={completed.has(activeSection.id)}
            todayPronTopic={TODAY_PRON_TOPIC}
            onMarkDone={() => markDone(activeSection.id)}
          />
        ) : (
          <div style={{
            marginTop: 28, textAlign: 'center', padding: '36px 20px',
            background: PALETTE.surface, borderRadius: 18, border: `1px solid ${PALETTE.border}`,
          }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>👆</div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Tap a section to begin</div>
            <div style={{ color: PALETTE.muted, fontSize: 12, marginTop: 5 }}>
              Exercises rotate daily — come back tomorrow for a fresh set.
            </div>
          </div>
        )}

        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 20 }}>
          {([
            { label: 'Speaking', color: '#FF7C6E' },
            { label: 'Writing', color: PALETTE.accent },
          ] as const).map(({ label, color }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
              <span style={{ fontSize: 11, color: PALETTE.muted }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
