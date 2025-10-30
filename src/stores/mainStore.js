import { defineStore } from 'pinia'
import { ref } from 'vue'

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

  return { user }
})
