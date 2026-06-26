import type { Exercise, Section, SectionType } from '../types';
import {
  WARMUP_POOL,
  PRONUNCIATION_POOL,
  ARTICULATION_POOL,
  FLUENCY_POOL,
  WRITING_POOL,
} from './exercises';

function getDayIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86_400_000);
}

function pickByDay<T>(pool: T[][], dayIndex: number): T[] {
  return pool[dayIndex % pool.length];
}

interface RawSection extends Omit<Section, 'exercises'> {
  pool: Exercise[][];
}

const BASE_SECTIONS: RawSection[] = [
  {
    id: 'warmup', label: 'Warm-Up', duration: 5, color: '#F5C842', icon: '🔥',
    type: 'speaking' as SectionType,
    title: 'Lip & Tongue Warm-Up',
    instruction: 'Loosen your articulators before speaking.',
    pool: WARMUP_POOL,
  },
  {
    id: 'pronunciation', label: 'Pronunciation', duration: 8, color: '#FF7C6E', icon: '🎯',
    type: 'speaking' as SectionType,
    title: 'Pronunciation Drills',
    instruction: 'Speak each set aloud slowly, then at normal speed. Focus on the target sound.',
    pool: PRONUNCIATION_POOL,
  },
  {
    id: 'articulation', label: 'Articulation', duration: 7, color: '#A78BFF', icon: '👄',
    type: 'speaking' as SectionType,
    title: 'Articulation & Clarity',
    instruction: 'Read each line 3×. Start slowly — speed comes after clarity.',
    pool: ARTICULATION_POOL,
  },
  {
    id: 'fluency', label: 'Fluency', duration: 5, color: '#4ECDA4', icon: '🗣️',
    type: 'speaking' as SectionType,
    title: 'Fluency Speaking',
    instruction: "Speak aloud without stopping — it's okay to stumble.",
    pool: FLUENCY_POOL,
  },
  {
    id: 'writing', label: 'Writing', duration: 5, color: '#6C8EFF', icon: '✍️',
    type: 'writing' as SectionType,
    title: 'Daily Writing Practice',
    instruction: 'Open a notebook or doc. Write without editing — just get words out.',
    pool: WRITING_POOL,
  },
];

export const DAY_INDEX = getDayIndex();

export const TODAY = new Date().toLocaleDateString('en-US', {
  weekday: 'long', month: 'long', day: 'numeric',
});

export const PRON_TOPICS = [
  'Vowel Sounds', 'Consonant Pairs', 'Stress & Rhythm',
  'Mid Vowels', 'Final Consonants & Linking', 'Intonation & Pitch', 'R & L', 'S/Z/SH/CH',
];

export const TODAY_PRON_TOPIC = PRON_TOPICS[DAY_INDEX % PRON_TOPICS.length];

export const SCHEDULE: Section[] = BASE_SECTIONS.map(({ pool, ...rest }) => ({
  ...rest,
  exercises: pickByDay(pool, DAY_INDEX),
}));
