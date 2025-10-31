import { onBeforeUnmount, ref } from 'vue'

export function useWebSocket() {
  const socket = ref(null)

  let onOpen = () => {}
  let onClose = () => {}
  let onError = () => {}
  let onMessage = () => {}

  function connect(userId) {
    if (socket.value) return
    socket.value = new WebSocket(`ws://localhost:9669/ws?id=${userId}`)
    socket.value.onopen = (event) => {
      onOpen(event)
    }

    socket.value.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        onMessage(data, event)
      } catch (e) {
        onMessage(event.data, event)
      }
    }

    socket.value.onclose = (event) => {
      socket.value = null
      onClose(event)
    }

    socket.value.onerror = (event) => {
      onError(event)
    }
  }
  function send(obj) {
    if (!socket.value || socket.value.readyState !== WebSocket.OPEN) {
      throw new Error('Websocket not open')
    }
    socket.value.send(typeof obj === 'string' ? obj : JSON.stringify(obj))
  }

  function close(code = 1000, reason) {
    if (socket.value) {
      socket.value.close(code, reason)
      socket.value = null
    }
  }

  function setOnOpen(fn) {
    onOpen = fn || (() => {})
  }

  function setOnClose(fn) {
    onClose = fn || (() => {})
  }

  function setOnError(fn) {
    onError = fn || (() => {})
  }

  function setOnMessage(fn) {
    onMessage = fn || (() => {})
  }

  onBeforeUnmount(() => {
    close()
  })

  return {
    connect,
    send,
    close,
    setOnOpen,
    setOnClose,
    setOnError,
    setOnMessage,
  }
}
