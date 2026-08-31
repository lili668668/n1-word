import { computed, ref, shallowRef } from 'vue'
import { defineStore } from 'pinia'
import { buildRound, hydrate, shuffle } from '../quiz'
import type { MistakeRecord, Option, Question, RawQuestion, Round } from '../types'

const RETRY_GAP = 10

export const useQuizStore = defineStore('quiz', () => {
  const bank = shallowRef<Question[]>([])
  const queue = ref<number[]>([])
  const cursor = ref(0)
  const round = shallowRef<Round | null>(null)
  const picked = shallowRef<Option | null>(null)
  const loading = ref(true)
  const error = ref('')

  const answered = ref(0)
  const correctCount = ref(0)
  const streak = ref(0)
  const mistakes = ref<MistakeRecord[]>([])

  const accuracy = computed(() =>
    answered.value ? Math.round((correctCount.value / answered.value) * 100) : 0,
  )
  const revealed = computed(() => picked.value !== null)

  function nextQuestion() {
    if (cursor.value >= queue.value.length) {
      queue.value = shuffle(bank.value.map((q) => q.id))
      cursor.value = 0
    }
    const id = queue.value[cursor.value++]
    picked.value = null
    round.value = buildRound(bank.value[id], bank.value)
  }

  async function load() {
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}words.json`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      bank.value = hydrate((await res.json()) as RawQuestion[])
      queue.value = shuffle(bank.value.map((q) => q.id))
      cursor.value = 0
      nextQuestion()
    } catch (e) {
      error.value = e instanceof Error ? e.message : String(e)
    } finally {
      loading.value = false
    }
  }

  function scheduleRetry(id: number) {
    const at = Math.min(cursor.value + RETRY_GAP, queue.value.length)
    queue.value.splice(at, 0, id)
  }

  function choose(option: Option) {
    if (revealed.value || !round.value) return
    picked.value = option
    answered.value++
    if (option.correct) {
      correctCount.value++
      streak.value++
      return
    }
    streak.value = 0
    const question = round.value.question
    mistakes.value.unshift({
      reading: question.reading,
      expected: question.answers.map((a) => a.surface).join(' / '),
      chosen: option.answer.surface,
    })
    scheduleRetry(question.id)
  }

  return {
    round,
    picked,
    loading,
    error,
    answered,
    correctCount,
    streak,
    mistakes,
    accuracy,
    revealed,
    load,
    choose,
    nextQuestion,
  }
})
