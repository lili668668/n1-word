import { onBeforeUnmount, onMounted } from 'vue'

interface Handlers {
  onSelect: (index: number) => void
  onAdvance: () => void
}

export function useShortcuts({ onSelect, onAdvance }: Handlers) {
  function handle(event: KeyboardEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      onAdvance()
      return
    }
    const index = Number(event.key)
    if (Number.isInteger(index) && index >= 1 && index <= 4) {
      event.preventDefault()
      onSelect(index - 1)
    }
  }

  onMounted(() => window.addEventListener('keydown', handle))
  onBeforeUnmount(() => window.removeEventListener('keydown', handle))
}
