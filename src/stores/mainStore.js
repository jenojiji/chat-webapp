import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export const useMainStore = defineStore('main-store', () => {
  //state
  const user = ref({
    id: null,
    fullname: null,
    email: null,
  })

  const users = ref([])
  const ws = ref(null)
  // keep messages as a ref to an object mapping userId -> Array<message>
  const messages = ref({})
  const router = useRouter()

  // helper to normalize incoming message objects to a consistent shape
  function _normalizeMessage(msg, fallbackReceiverId) {
    return {
      ID: String(msg.ID ?? msg.id ?? Date.now()),
      Content: msg.Content ?? msg.content ?? msg.text ?? '',
      SenderID: String(msg.SenderID ?? msg.senderId ?? msg.sender_id ?? user.value.id ?? ''),
      ReceiverID: String(
        msg.ReceiverID ?? msg.recipientId ?? msg.recipient_id ?? fallbackReceiverId ?? '',
      ),
      CreatedAt: msg.CreatedAt ?? msg.createdAt ?? msg.CreatedAt ?? new Date().toISOString(),
    }
  }

  // add message in a way that preserves reactivity (replace messages object)
  function addMessage(otherUserId, msg) {
    const idKey = String(otherUserId)
    const normalized = _normalizeMessage(msg, idKey)

    const currentList = messages.value[idKey] ? [...messages.value[idKey]] : []
    currentList.push(normalized)

    // replace the messages object so Vue's reactivity always notices the change
    messages.value = { ...messages.value, [idKey]: currentList }
  }

  // set full history for a user (replace list reactively)
  function setMessagesForUser(otherUserId, list) {
    const idKey = String(otherUserId)
    const normalizedList = Array.isArray(list) ? list.map((m) => _normalizeMessage(m, idKey)) : []
    messages.value = { ...messages.value, [idKey]: normalizedList }
  }

  function logout() {
    user.value = { id: null, fullname: null, email: null }
    console.log('removed user:now user-', user.value)
    localStorage.removeItem('main-store')
    router.push('/signin')
  }

  return { user, users, messages, addMessage, setMessagesForUser, logout }
})
