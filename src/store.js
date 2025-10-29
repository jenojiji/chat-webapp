// src/store.js
import { reactive } from 'vue';

// A simple, reactive object to share state across components
export const store = reactive({
  user: {
    id: null,
    username: null,
  },

  // We'll populate this with the list of other users
  users: [],

  // WebSocket instance
  ws: null,
  
  // A place to hold messages for the active chat
  // The key will be the other user's ID
  messages: {},
});