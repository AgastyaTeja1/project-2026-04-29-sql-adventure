import type { Chapter } from '../types'
import { chapter1Puzzles, CHAPTER1_SCHEMA } from './puzzles/chapter1'
import { chapter2Puzzles, CHAPTER2_SCHEMA } from './puzzles/chapter2'
import { chapter3Puzzles, CHAPTER3_SCHEMA } from './puzzles/chapter3'

export const CHAPTERS: Chapter[] = [
  {
    id: 'chapter-1',
    order: 1,
    title: 'The Suspect List',
    subtitle: 'Master the fundamentals',
    description:
      'DataCorp has reported $5 million missing. You have been granted access to the employee database. Master the basics of SQL to map out the suspects.',
    storyArc:
      'You arrive at DataCorp headquarters on a rainy Tuesday. The CFO is pale, the CEO is "unavailable", and finance staff are whispering. Your first task: understand who works here.',
    schemaSetup: CHAPTER1_SCHEMA,
    puzzles: chapter1Puzzles,
    unlockRequirement: 0,
  },
  {
    id: 'chapter-2',
    order: 2,
    title: 'Following the Money',
    subtitle: 'JOINs and aggregation',
    description:
      'Transaction records and system access logs have been recovered. Join the data to trace the money flow and identify who touched the wire transfer system.',
    storyArc:
      'Day 2. You have recovered transaction logs from a backup server the culprit thought was wiped. Time to cross-reference the data and follow every dollar.',
    schemaSetup: CHAPTER2_SCHEMA,
    puzzles: chapter2Puzzles,
    unlockRequirement: 7,
  },
  {
    id: 'chapter-3',
    order: 3,
    title: 'The Evidence',
    subtitle: 'Advanced SQL mastery',
    description:
      'Apply window functions, CTEs, and advanced techniques to build the final evidence report and close the case.',
    storyArc:
      'Day 3. The DA needs a airtight case. Use the most powerful SQL weapons in your arsenal to construct the final evidence dossier.',
    schemaSetup: CHAPTER3_SCHEMA,
    puzzles: chapter3Puzzles,
    unlockRequirement: 17,
  },
]

export function getChapter(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id)
}

export function getChapterByOrder(order: number): Chapter | undefined {
  return CHAPTERS.find((c) => c.order === order)
}

export const TOTAL_PUZZLES = CHAPTERS.reduce((sum, c) => sum + c.puzzles.length, 0)
export const TOTAL_XP = CHAPTERS.reduce(
  (sum, c) => sum + c.puzzles.reduce((s, p) => s + p.xpReward, 0),
  0
)
