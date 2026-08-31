<script setup lang="ts">
import { computed, ref } from 'vue'
import RubyWord from './RubyWord.vue'
import type { Option } from '../types'

const props = defineProps<{
  option: Option
  index: number
  revealed: boolean
  picked: boolean
}>()

defineEmits<{ choose: [] }>()

const expanded = ref(false)

const state = computed(() => {
  if (!props.revealed) return 'idle'
  if (props.option.correct) return 'correct'
  return props.picked ? 'wrong' : 'muted'
})
</script>

<template>
  <div class="option" :class="state">
    <button class="face" :disabled="revealed" @click="$emit('choose')">
      <span class="key">{{ index + 1 }}</span>
      <span class="surface">
        <RubyWord v-if="revealed" :parts="option.answer.ruby" />
        <template v-else>{{ option.answer.surface }}</template>
      </span>
      <span v-if="revealed" class="mark">{{ option.correct ? '✓' : picked ? '✕' : '' }}</span>
    </button>

    <p v-if="revealed" class="meaning" :class="{ clamped: !expanded }" @click="expanded = !expanded">
      {{ option.answer.meaning }}
    </p>
  </div>
</template>

<style scoped>
.option {
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  transition: border-color 0.18s, background 0.18s, opacity 0.18s;
}

.option.correct {
  border-color: var(--ok);
  background: var(--ok-bg);
}

.option.wrong {
  border-color: var(--bad);
  background: var(--bad-bg);
}

.option.muted {
  opacity: 0.55;
}

.face {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  width: 100%;
  padding: 1.1rem 1.2rem;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.face:disabled {
  cursor: default;
}

.option.idle .face:hover {
  background: var(--hover);
  border-radius: 10px;
}

.key {
  flex: none;
  width: 1.6rem;
  height: 1.6rem;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 5px;
  font-size: 0.75rem;
  color: var(--dim);
}

.surface {
  flex: 1;
  font-size: 1.5rem;
  line-height: 1.9;
  letter-spacing: 0.04em;
}

.mark {
  flex: none;
  font-size: 1.1rem;
  color: var(--dim);
}

.option.correct .mark {
  color: var(--ok);
}

.option.wrong .mark {
  color: var(--bad);
}

.meaning {
  margin: 0;
  padding: 0 1.2rem 1rem 4.1rem;
  color: var(--dim);
  font-size: 0.9rem;
  line-height: 1.7;
  cursor: pointer;
}

.meaning.clamped {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
