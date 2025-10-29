<template>
  <div class="form-container">
    <h3>Register</h3>
    <div class="muted">Create an account to join the demo</div>
    
    <label>Username</label>
    <input v-model="username" type="text" placeholder="pick a username" />
    
    <label>Password</label>
    <input v-model="password" type="password" placeholder="password" @keypress.enter="register" />
    
    <button @click="register">Create account</button>
    
    <div class="switch-form muted">
      Already have an account? <router-link to="/">Login</router-link>
    </div>
    
    <div v-if="message" class="small-msg">{{ message }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

// Reactive variables for the form inputs
const username = ref('');
const password = ref('');
const message = ref('');
const router = useRouter();

// URL of your Go backend's register endpoint
const API_URL = 'http://localhost:9669';

async function register() {
  if (!username.value || !password.value) {
    message.value = 'Please complete both fields';
    return;
  }
  try {
    const response = await fetch(`${API_URL}/register`, {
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

    message.value = 'Account created! Redirecting to login...';
    setTimeout(() => router.push('/'), 1500); // Redirect to login page
  } catch (err) {
    message.value = 'Registration failed: ' + err.message;
  }
}
</script>