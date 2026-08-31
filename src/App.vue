<script setup lang="ts">
import { computed, onMounted } from 'vue'
import OptionCard from './components/OptionCard.vue'
import StatsBar from './components/StatsBar.vue'
import { useShortcuts } from './composables/useShortcuts'
import { useQuizStore } from './stores/quiz'

const quiz = useQuizStore()

const alternatives = computed(() => {
  const answers = quiz.round?.question.answers ?? []
  return answers.length > 1 ? answers.map((a) => a.surface).join('　/　') : ''
})

function select(index: number) {
  const option = quiz.round?.options[index]
  if (option) quiz.choose(option)
}

function advance() {
  if (quiz.revealed) quiz.nextQuestion()
}

useShortcuts({ onSelect: select, onAdvance: advance })

onMounted(quiz.load)
</script>

<template>
  <main class="app">
    <p v-if="quiz.loading" class="notice">載入題庫中…</p>
    <p v-else-if="quiz.error" class="notice error">題庫載入失敗：{{ quiz.error }}</p>

    <template v-else-if="quiz.round">
      <StatsBar />

      <section class="prompt">
        <p class="reading">{{ quiz.round.question.reading }}</p>
        <p class="attrs">
          <span>聲調 {{ quiz.round.question.pitch }}</span>
          <span>{{ quiz.round.question.pos }}</span>
        </p>
      </section>

      <section class="options">
        <OptionCard
          v-for="(option, i) in quiz.round.options"
          :key="`${quiz.round.question.id}-${option.questionId}-${i}`"
          :option="option"
          :index="i"
          :revealed="quiz.revealed"
          :picked="quiz.picked === option"
          @choose="quiz.choose(option)"
        />
      </section>

      <footer v-if="quiz.revealed" class="foot">
        <p v-if="alternatives" class="alt">這個讀音有多個正確寫法：{{ alternatives }}</p>
        <button class="next" @click="advance">下一題　<kbd>空白</kbd></button>
      </footer>
      <p v-else class="hint">按 <kbd>1</kbd>–<kbd>4</kbd> 選擇答案</p>
    </template>
  </main>
</template>

<style scoped>
.app {
  max-width: 40rem;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;
}

.notice {
  padding-top: 6rem;
  text-align: center;
  color: var(--dim);
}

.notice.error {
  color: var(--bad);
}

.prompt {
  padding: 3.5rem 0 2.5rem;
  text-align: center;
}

.reading {
  margin: 0;
  font-size: 2.6rem;
  font-weight: 500;
  letter-spacing: 0.12em;
}

.attrs {
  display: flex;
  justify-content: center;
  gap: 1.2rem;
  margin: 1rem 0 0;
  font-size: 0.85rem;
  color: var(--dim);
}

.options {
  display: grid;
  gap: 0.6rem;
}

.foot {
  padding-top: 2rem;
  text-align: center;
}

.alt {
  margin: 0 0 1.2rem;
  padding: 0.7rem 1rem;
  border-radius: 8px;
  background: var(--ok-bg);
  color: var(--ok);
  font-size: 0.88rem;
}

.next {
  padding: 0.75rem 1.6rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  color: var(--fg);
  font: inherit;
  font-size: 0.95rem;
  cursor: pointer;
}

.next:hover {
  border-color: var(--dim);
}

.hint {
  padding-top: 2rem;
  text-align: center;
  color: var(--dim);
  font-size: 0.82rem;
}

kbd {
  padding: 0.1rem 0.4rem;
  border: 1px solid var(--line);
  border-radius: 4px;
  font-size: 0.85em;
  font-family: inherit;
}
</style>
