import { Question } from '@/store/exam-store'
import { QUESTIONS_2020 } from './questions-2020'
import { QUESTIONS_2021 } from './questions-2021'
import { QUESTIONS_2022 } from './questions-2022'
import { QUESTIONS_2023 } from './questions-2023'
import { QUESTIONS_2024 } from './questions-2024'

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_2020,
  ...QUESTIONS_2021,
  ...QUESTIONS_2022,
  ...QUESTIONS_2023,
  ...QUESTIONS_2024,
]

export function getQuestionsByYear(year: number): Question[] {
  return ALL_QUESTIONS.filter(q => q.year === year)
}

export function getQuestionsBySection(section: string): Question[] {
  return ALL_QUESTIONS.filter(q => q.section === section)
}

export function getQuestionsByYearAndSection(year: number, section: string): Question[] {
  return ALL_QUESTIONS.filter(q => q.year === year && q.section === section)
}

export function getRandomQuestions(count: number): Question[] {
  const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

export const YEARS = [2020, 2021, 2022, 2023, 2024]
export const SECTIONS = ['verbal', 'aptitude', 'reasoning'] as const
export const SECTION_INFO = {
  verbal: { name: 'Verbal Ability', count: 25, icon: '📖', color: '#10b981' },
  aptitude: { name: 'Aptitude', count: 20, icon: '🧮', color: '#6366f1' },
  reasoning: { name: 'Reasoning', count: 20, icon: '🧩', color: '#f59e0b' },
}
