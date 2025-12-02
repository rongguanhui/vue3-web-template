import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  // --- State ---

  /**
   * Controls the collapsed state of the main sidebar.
   * `false` = expanded (default), `true` = collapsed.
   */
  const isSidebarCollapsed = ref(false)

  /**
   * Controls the visibility of the floating AI Assistant window.
   * `false` = hidden (default), `true` = visible.
   */
  const isAiAssistantVisible = ref(false)

  // --- Actions ---

  /**
   * Toggles the sidebar's collapsed state.
   */
  function toggleSidebar(): void {
    isSidebarCollapsed.value = !isSidebarCollapsed.value
  }

  /**
   * Toggles the AI Assistant's visibility.
   */
  function toggleAiAssistant(): void {
    isAiAssistantVisible.value = !isAiAssistantVisible.value
  }

  /**
   * Explicitly closes the AI Assistant.
   */
  function closeAiAssistant(): void {
    isAiAssistantVisible.value = false
  }

  return {
    isSidebarCollapsed,
    isAiAssistantVisible,
    toggleSidebar,
    toggleAiAssistant,
    closeAiAssistant,
  }
})
