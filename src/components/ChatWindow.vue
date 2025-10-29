<template>
  <div class="chat-main">
    <div v-if="!selectedUser" class="no-chat-selected">
      Select a user to start chatting
    </div>
    <template v-else>
      <div class="chat-window-header"> {{ selectedUser.username }}</div>
      <div class="messages">
        <div 
          v-for="(msg, index) in messagesForSelectedUser" 
          :key="index"
          class="message"
          :class="{ me: msg.sender === 'me' }"
        >
          <div>{{ msg.text }}</div>
        </div>
      </div>
      <div class="composer">
        <input 
          v-model="newMessage" 
          placeholder="Type a private message" 
          @keypress.enter="sendMessage"
        />
        <button @click="sendMessage">Send</button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { store } from '../store';

const props = defineProps({
  selectedUser: Object,
});

const emit = defineEmits(['sendMessage']);

const newMessage = ref('');

// A computed property automatically updates when its dependencies change.
// Here, it gets the right message list from the store for the selected user.
const messagesForSelectedUser = computed(() => {
  if (!props.selectedUser) return [];
  return store.messages[props.selectedUser.id] || [];
});

function sendMessage() {
  if (newMessage.value.trim() === '') return;
  emit('sendMessage', newMessage.value);
  newMessage.value = ''; // Clear the input
}
</script>