import type { Option, Question, RawQuestion, Round } from './types'

const OPTION_COUNT = 4

export function hydrate(raw: RawQuestion[]): Question[] {
  return raw.map((q) => ({
    id: q.i,
    reading: q.r,
    pitch: q.p,
    pos: q.s,
    answers: q.a.map(([surface, ruby, meaning]) => ({ surface, ruby, meaning })),
    distractors: q.d,
  }))
}

export function shuffle<T>(items: T[]): T[] {
  const out = items.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export function buildRound(question: Question, bank: Question[]): Round {
  const correct: Option[] = question.answers
    .slice(0, OPTION_COUNT - 1)
    .map((answer) => ({ questionId: question.id, answer, correct: true }))

  const seen = new Set([question.reading])
  const pool: Option[] = []
  for (const id of question.distractors) {
    const other = bank[id]
    if (!other || seen.has(other.reading)) continue
    seen.add(other.reading)
    pool.push({ questionId: other.id, answer: other.answers[0], correct: false })
  }

  const needed = OPTION_COUNT - correct.length
  const chosen = shuffle(pool).slice(0, needed)
  while (chosen.length < needed) {
    const other = bank[Math.floor(Math.random() * bank.length)]
    if (seen.has(other.reading)) continue
    seen.add(other.reading)
    chosen.push({ questionId: other.id, answer: other.answers[0], correct: false })
  }

  return { question, options: shuffle([...correct, ...chosen]) }
}
