export interface RubyPart {
  text: string
  rt?: string
}

export interface Answer {
  surface: string
  ruby: RubyPart[]
  meaning: string
}

export interface Question {
  id: number
  reading: string
  pitch: string
  pos: string
  answers: Answer[]
  distractors: number[]
}

export interface Option {
  questionId: number
  answer: Answer
  correct: boolean
}

export interface Round {
  question: Question
  options: Option[]
}

export interface MistakeRecord {
  reading: string
  expected: string
  chosen: string
}

type RawAnswer = [string, RubyPart[], string]

export interface RawQuestion {
  i: number
  r: string
  p: string
  s: string
  a: RawAnswer[]
  d: number[]
}
