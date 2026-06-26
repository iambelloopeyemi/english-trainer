import { useState, useEffect, useRef } from 'react';

export function useTimer(totalSeconds: number, onComplete?: () => void) {
  const [seconds, setSeconds] = useState(totalSeconds);
  const [running, setRunning] = useState(false);
  const onCompleteRef = useRef(onComplete);

  // Keep ref in sync without adding onComplete to interval deps
  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds(prev => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  // Stop + notify when countdown hits zero
  useEffect(() => {
    if (seconds === 0 && running) {
      setRunning(false);
      onCompleteRef.current?.();
    }
  }, [seconds, running]);

  function toggle() {
    if (seconds === 0) {
      setSeconds(totalSeconds);
      setRunning(true);
    } else {
      setRunning(r => !r);
    }
  }

  function reset() {
    setRunning(false);
    setSeconds(totalSeconds);
  }

  return { seconds, running, toggle, reset };
}
