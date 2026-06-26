import { PALETTE } from '../theme';
import type { Exercise } from '../types';

interface Props {
  exercise: Exercise;
  index: number;
  color: string;
}

export function ExerciseCard({ exercise, index, color }: Props) {
  return (
    <div style={{
      background: PALETTE.surface,
      borderRadius: 11,
      padding: '13px 14px',
      borderLeft: `3px solid ${color}`,
    }}>
      <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
        <span style={{ color, marginRight: 5, fontSize: 11 }}>#{index + 1}</span>
        {exercise.name}
      </div>
      <div style={{ fontSize: 12, color: PALETTE.muted, lineHeight: 1.75, whiteSpace: 'pre-line' }}>
        {exercise.desc}
      </div>
    </div>
  );
}
