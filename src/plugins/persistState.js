export function persistStatePlugin(context) {
  const { store } = context
  const key = store.$id

  // hydrate from localStorage (only if something saved)
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const parsed = JSON.parse(raw)
      // patch store with persisted keys (e.g. user)
      store.$patch(parsed)
    }
  } catch (e) {
    // ignore parse errors
    console.warn('[persistState] failed to hydrate', e)
  }

  // subscribe to store changes and persist relevant keys
  store.$subscribe((_mutation, state) => {
    try {
      const toPersist = {}
      if (state.user !== undefined) toPersist.user = state.user
      // add other keys if you want: toPersist.messages = state.messages
      localStorage.setItem(key, JSON.stringify(toPersist))
    } catch (e) {
      console.warn('[persistState] failed to persist', e)
    }
  })
}
