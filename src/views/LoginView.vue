<template>
  <div class="form-container">
    <h3>Login</h3>
    <div class="muted">Sign in to continue</div>
    
    <label>Username</label>
    <input v-model="username" type="text" placeholder="username" />
    
    <label>Password</label>
    <input v-model="password" type="password" placeholder="password" @keypress.enter="login"/>
    
    <button @click="login">Sign in</button>
    
    <div class="switch-form muted">
      New here? <router-link to="/register">Register</router-link>
    </div>
    
    <div v-if="message" class="small-msg">{{ message }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { store } from '../store'; // Import our simple store

const username = ref('');
const password = ref('');
const message = ref('');
const router = useRouter();

// URL of your Go backend's login endpoint
const API_URL = 'http://localhost:9669';

async function login() {
  if (!username.value || !password.value) {
    message.value = 'Please enter credentials';
    return;
  }
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username.value,
        password: password.value,
      }),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const userData = await response.json();
    
    // Save user data to our global store
    store.user.id = userData.id;
    store.user.username = userData.username;

    // Redirect to the chat page
    router.push('/chat');
  } catch (err) {
    message.value = 'Login failed: ' + err.message;
  }
}
</script>