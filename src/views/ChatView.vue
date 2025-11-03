<template>
  <div class="app-root">
    <ChatSidebar :users="store.users" :selectedUser="selectedUser" @select-user="selectUser" />
    <ChatArea :user="selectedUser" :messages="messages" @send-message="handleSendMessage" />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import { useMainStore } from "@/stores/mainStore";
import { useWebSocket } from "@/composables/useWebSocket";
import ChatSidebar from "@/components/ChatSidebar.vue";
import ChatArea from "@/components/ChatArea.vue";

const API_URL = 'http://localhost:9669'
const WS_URL = 'ws://localhost:9669'

const { connect, send, setOnMessage, setOnOpen, setOnClose, close } = useWebSocket()
const store = useMainStore()

onMounted(() => {
  setOnOpen(() => {
    console.log("WS Connected");
  })

  setOnClose(() => {
    console.log("WS Closed");
  })


  //connect when component mounts
  connect(store.user.id)

  setOnMessage((data) => {
    if (data) {
      console.log('Private message from', data.sender_id, data.content)
      store.addMessage(data.recipient_id, {
        content: data.content,
        senderId: data.sender_id,
        recipientId: data.recipient_id
      })
    }
  })
  fetchUsers()


})
async function fetchUsers() {
  try {
    const response = await fetch(`${API_URL}/users`)
    if (!response.ok) {
      throw new Error("fetch users failed");
    }
    const allUsers = await response.json()
    console.log(allUsers);

    store.users = allUsers.filter(u => u.id !== store.user.id)
  } catch (err) {
    console.log(err);
  }
}

async function fetchMessageHistory(selectedUserId) {
  console.log("selectuserid:", selectedUserId);

  try {
    const response = await fetch(`${API_URL}/messages?sender_id=${store.user.id}&receiver_id=${selectedUserId}`)
    if (!response.ok) {
      console.log("fetching message history failed");
    }

    const messagesData = await response.json()
    console.log(messagesData);
    store.messages[selectedUserId] = messagesData

  } catch (err) {
    console.log(err);
  }
}

function sendPrivate(recipientId, text) {
  console.log("sending message");

  const payload = {
    type: 'private',
    sender_id: store.user.id.toString(),
    recipient_id: recipientId.toString(),
    content: text
  };

  console.log(payload);


  store.addMessage(recipientId, {
    Content: text,
    SenderID: store.user.id.toString(),
    RecipientID: recipientId.toString(),
    CreatedAt: new Date().toISOString()
  });

  send(payload)
}

onBeforeUnmount(() => {
  close()
})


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

// const messages = ref([
//   { id: "1", text: "Hey! How are you doing?", timestamp: "10:30 AM", sent: false },
//   { id: "2", text: "I'm doing great, thanks! How about you?", timestamp: "10:31 AM", sent: true },
//   { id: "3", text: "Pretty good! Just working on some projects", timestamp: "10:32 AM", sent: false },
//   { id: "4", text: "That's awesome! What kind of projects?", timestamp: "10:33 AM", sent: true },
// ]);



const selectedUser = ref(null);

function selectUser(user) {
  console.log("selected");

  selectedUser.value = user;
  fetchMessageHistory(selectedUser.value.id)
}

const messages = computed(() => {
  const id = selectedUser.value?.id
  return id ? (store.messages[id] || []) : []
})

function handleSendMessage(text) {
  sendPrivate(selectedUser.value.id, text)
}
</script>

<style scoped>
.app-root {
  display: flex;
  flex-direction: row;
  width: auto;
  height: auto;
  background: var(--bg);
  font-family: Inter, system-ui, Arial, sans-serif;
}
</style>
