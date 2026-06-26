import { PALETTE } from '../theme';
import { ProgressRing } from './ProgressRing';

interface Props {
  seconds: number;
  total: number;
  color: string;
}

export function TimerWidget({ seconds, total, color }: Props) {
  const pct = total > 0 ? 1 - seconds / total : 0;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return (
    <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <ProgressRing pct={pct} color={color} />
      <div style={{ position: 'absolute', textAlign: 'center' }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: PALETTE.text, fontFamily: 'monospace' }}>
          {m}:{s.toString().padStart(2, '0')}
        </div>
      </div>
    </div>
  );
}
