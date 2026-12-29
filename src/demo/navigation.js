import { computed, onMounted, onUnmounted, shallowRef } from 'vue'

export function useDemoNavigation(entries) {
  const defaultEntryId = entries[0]?.id || 'ap-button'

  const readLocation = () => {
    const params = new URLSearchParams(window.location.search)
    const entryId = params.get('component')
    const entry = entries.find(item => item.id === entryId)
    return {
      view: params.get('view') === 'config' ? 'config' : 'workbench',
      entryId: entry?.id ?? defaultEntryId,
    }
  }

  const navigation = shallowRef(readLocation())
  const activeView = computed(() => navigation.value.view)
  const activeEntryId = computed(() => navigation.value.entryId)

  const syncFromLocation = () => {
    navigation.value = readLocation()
  }

  const navigateTo = (view, entryId = activeEntryId.value) => {
    if (view === activeView.value && entryId === activeEntryId.value) return

    const url = new URL(window.location.href)
    url.searchParams.set('view', view)
    url.searchParams.set('component', entryId)
    window.history.pushState(null, '', url.href)
    syncFromLocation()
  }

  onMounted(() => {
    window.addEventListener('popstate', syncFromLocation)
  })

  onUnmounted(() => {
    window.removeEventListener('popstate', syncFromLocation)
  })

  return { activeView, activeEntryId, navigateTo }
}
