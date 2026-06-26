export interface Exercise {
  name: string;
  desc: string;
}

export type SectionType = 'speaking' | 'writing';

export interface Section {
  id: string;
  label: string;
  duration: number;
  color: string;
  icon: string;
  type: SectionType;
  title: string;
  instruction: string;
  exercises: Exercise[];
}
