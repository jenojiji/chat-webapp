



<template>
  <div class="app-root">
    <ChatSidebar
      :users="users"
      :selectedUser="selectedUser"
      @select-user="selectUser"
    />
    <ChatArea
      :user="selectedUser"
      :messages="messages"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import ChatSidebar from "@/components/ChatSidebar.vue";
import ChatArea from "@/components/ChatArea.vue";

/* Types (informal) */
/* User: { id, name, avatar, lastMessage, timestamp, unread, online } */
/* Message: { id, text, timestamp, sent } */

const users = ref([
  {
    id: "1",
    name: "Alice Johnson",
    avatar: "AJ",
    lastMessage: "Hey! How are you doing?",
    timestamp: "2m ago",
    unread: 2,
    online: true,
  },
  {
    id: "2",
    name: "Bob Smith",
    avatar: "BS",
    lastMessage: "Thanks for the help!",
    timestamp: "1h ago",
    unread: 0,
    online: true,
  },
  {
    id: "3",
    name: "Carol White",
    avatar: "CW",
    lastMessage: "See you tomorrow!",
    timestamp: "3h ago",
    unread: 0,
    online: false,
  },
  {
    id: "4",
    name: "David Brown",
    avatar: "DB",
    lastMessage: "That sounds great!",
    timestamp: "1d ago",
    unread: 1,
    online: false,
  },
]);

const messages = ref([
  { id: "1", text: "Hey! How are you doing?", timestamp: "10:30 AM", sent: false },
  { id: "2", text: "I'm doing great, thanks! How about you?", timestamp: "10:31 AM", sent: true },
  { id: "3", text: "Pretty good! Just working on some projects", timestamp: "10:32 AM", sent: false },
  { id: "4", text: "That's awesome! What kind of projects?", timestamp: "10:33 AM", sent: true },
]);

const selectedUser = ref(users.value[0]);

function selectUser(user) {
  selectedUser.value = user;
}

function handleSendMessage(text) {
  const id = Date.now().toString();
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const displayTime = `${((hours + 11) % 12) + 1}:${minutes} ${hours >= 12 ? "PM" : "AM"}`;

  messages.value.push({
    id,
    text,
    timestamp: displayTime,
    sent: true,
  });

  // Optionally update selected user's last message / timestamp / unread
  selectedUser.value.lastMessage = text;
  selectedUser.value.timestamp = "Just now";
  selectedUser.value.unread = 0;
}
</script>

<style scoped>

.app-root{
  display:flex;
  flex-direction: row;
  width: auto;
  height:auto;
  background:var(--bg);
  font-family: Inter, system-ui, Arial, sans-serif;
}
</style>
