<script setup lang="ts">
import type { RubyPart } from '../types'

defineProps<{ parts: RubyPart[] }>()
</script>

<template>
  <ruby class="ruby-word">
    <template v-for="(part, i) in parts" :key="i">
      <rb>{{ part.text }}</rb><rt>{{ part.rt ?? '' }}</rt>
    </template>
  </ruby>
</template>

<style scoped>
.ruby-word {
  ruby-position: over;
}

rt {
  font-size: 0.45em;
  color: var(--accent);
  letter-spacing: 0.02em;
}
</style>
