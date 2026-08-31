<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuizStore } from '../stores/quiz'

const quiz = useQuizStore()
const open = ref(false)
const wrongCount = computed(() => quiz.answered - quiz.correctCount)
</script>

<template>
  <header class="bar">
    <div class="stats">
      <span><b>{{ quiz.answered }}</b> 題</span>
      <span><b>{{ quiz.correctCount }}</b> 正確</span>
      <span><b>{{ quiz.accuracy }}</b>% 正確率</span>
      <span><b>{{ quiz.streak }}</b> 連對</span>
    </div>
    <button v-if="wrongCount" class="toggle" @click="open = !open">
      錯題 {{ wrongCount }} {{ open ? '▲' : '▼' }}
    </button>
  </header>

  <ul v-if="open && quiz.mistakes.length" class="mistakes">
    <li v-for="(m, i) in quiz.mistakes" :key="i">
      <span class="reading">{{ m.reading }}</span>
      <span class="expected">{{ m.expected }}</span>
      <span class="chosen">你選了 {{ m.chosen }}</span>
    </li>
  </ul>
</template>

<style scoped>
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 1.4rem;
  font-size: 0.85rem;
  color: var(--dim);
}

b {
  color: var(--fg);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.toggle {
  flex: none;
  padding: 0.35rem 0.7rem;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: none;
  color: var(--dim);
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
}

.toggle:hover {
  color: var(--fg);
  border-color: var(--dim);
}

.mistakes {
  margin: 0;
  padding: 0.9rem 0 0;
  list-style: none;
  max-height: 30vh;
  overflow-y: auto;
  font-size: 0.85rem;
}

.mistakes li {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  padding: 0.45rem 0;
  border-bottom: 1px solid var(--line);
}

.reading {
  color: var(--dim);
  min-width: 8rem;
}

.expected {
  color: var(--ok);
}

.chosen {
  color: var(--bad);
}
</style>
