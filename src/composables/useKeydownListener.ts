import { onMounted, onUnmounted } from 'vue'

type KeydownCallback = (event: KeyboardEvent) => void

/**
 * @description A composable to safely set up and tear down a global keydown event listener.
 * @param callback The function to execute when a keydown event occurs.
 */
export function useKeydownListener(callback: KeydownCallback) {
  onMounted(() => {
    window.addEventListener('keydown', callback)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', callback)
  })
}
