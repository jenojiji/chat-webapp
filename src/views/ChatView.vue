<template>
  <div class="chat-container">
    <header class="chat-header">
      <div>
        <strong>{{ store.user.username }}</strong>
        <div class="small">Connected (ID: {{ store.user.id }})</div>
      </div>
      <button @click="logout" class="logout-btn">Log out</button>
    </header>

    <div class="chat-shell">
      <UserList :users="store.users" @select-user="handleUserSelection" />
      <ChatWindow :selectedUser="selectedUser" @send-message="sendMessage" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { store } from '../store';
import UserList from '../components/UserList.vue';
import ChatWindow from '../components/ChatWindow.vue';

const router = useRouter();
const selectedUser = ref(null);

const API_URL = 'http://localhost:9669';
const WS_URL = 'ws://localhost:9669';

function handleUserSelection(user) {
  selectedUser.value = user;
  fetchMessageHistory(user.id)
}

async function fetchMessageHistory(selectedUserId) {
  try {
    const response = await fetch(`${API_URL}/messages?user_id=${selectedUserId}`);
    if (!response.ok) throw new Error('Failed to fetch messages')
    const messages = await response.json();
    // format messages for chatwindow
    store.messages[selectedUserId] = messages.map(msg => ({
      text: msg.Content,
      sender: msg.SenderId,
      recipient: msg.RecipientId,
      createdAt: msg.CreatedAt
    }));

  }
  catch (error) {
    console.error('Error fetching message history:', error)
  }
}

async function fetchUsers() {
  try {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    const allUsers = await response.json();
    // Filter out the current user from the list
    store.users = allUsers.filter(u => u.id !== store.user.id);
  } catch (error) {
    console.error('Error fetching users:', error);
  }
}

function connectWebSocket() {
  const ws = new WebSocket(`${WS_URL}/ws?id=${store.user.id}`);
  store.ws = ws;

  ws.onopen = () => console.log('WebSocket connected');
  ws.onclose = () => console.log('WebSocket disconnected');
  ws.onerror = (err) => console.error('WebSocket error:', err);

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === 'private') {
      const senderId = msg.sender_id;
      if (!store.messages[senderId]) {
        store.messages[senderId] = [];
      }
      store.messages[senderId].push({
        text: msg.content,
        sender: 'them'
      });
    }
  };
}

function sendMessage(content) {
  if (!selectedUser.value || !store.ws) return;

  const payload = {
    type: 'private',
    sender_id: store.user.id.toString(),
    recipient_id: selectedUser.value.id.toString(),
    content: content,
  };

  store.ws.send(JSON.stringify(payload));

  // Add the message to our local state for immediate display
  const recipientId = selectedUser.value.id;
  if (!store.messages[recipientId]) {
    store.messages[recipientId] = [];
  }
  store.messages[recipientId].push({
    text: content,
    sender: 'me'
  });
}

function logout() {
  if (store.ws) store.ws.close();
  // Clear the store
  store.user.id = null;
  store.user.username = null;
  store.users = [];
  store.messages = {};
  router.push('/');
}

// When the component is created, fetch users and connect to WebSocket
onMounted(() => {
  fetchUsers();
  connectWebSocket();
});

// When the component is destroyed (e.g., on logout), close the connection
onUnmounted(() => {
  if (store.ws) {
    store.ws.close();
  }
});
</script>