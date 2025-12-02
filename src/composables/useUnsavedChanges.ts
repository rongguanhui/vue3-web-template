import { ref, onBeforeUnmount } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
/**
@description A composable to prevent navigation away from a page with unsaved changes.
@param isDirty - A ref<boolean> that tracks if the form has been modified.
*/
export function useUnsavedChangesGuard(isDirty: Ref<boolean>) {
  const confirmationMessage = 'You have unsaved changes. Are you sure you want to leave?'
  // Hook into Vue Router's navigation guard
  onBeforeRouteLeave(() => {
    if (isDirty.value) {
      // This will trigger the browser's native confirmation dialog
      if (!window.confirm(confirmationMessage)) {
        return false // Cancel the navigation
      }
    }
    return true // Allow navigation
  })
  // Also hook into the browser's "beforeunload" event (for closing tab/browser)
  const beforeUnloadHandler = (event: BeforeUnloadEvent) => {
    if (isDirty.value) {
      event.preventDefault()
      // Most modern browsers will show a generic message, not this custom one
      event.returnValue = confirmationMessage
    }
  }
  window.addEventListener('beforeunload', beforeUnloadHandler)
  // Clean up the event listener when the component is unmounted
  onBeforeUnmount(() => {
    window.removeEventListener('beforeunload', beforeUnloadHandler)
  })
}
