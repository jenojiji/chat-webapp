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
  const messages = ref({})
  const router = useRouter()

  function addMessage(otherUserId, msg) {
    if (!messages.value[otherUserId]) {
      messages.value[otherUserId] = []
    }
    messages.value[otherUserId].push(msg)
  }

  function logout() {
    user.value = { id: null, fullname: null, email: null }
    console.log('removed user:now user-', user.value)
    localStorage.removeItem('main-store')
    router.push('/signin')
  }

  return { user, users, messages, addMessage, logout }
})
