<template>
  <div class="min-h-screen">
    <div class="container">
      <div class="header">
        <div class="logo-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>

        <h1>Welcome back</h1>
        <p class="lead">Sign in to continue to ChatApp</p>
      </div>

      <div class="card-wrap" role="region" aria-label="Create account form">
        <form @submit.prevent="onSubmit" class="form" novalidate>

          <div class="form-item">
            <label for="email">Email</label>
            <input id="email" name="email" class="input" type="email" placeholder="you@example.com" v-model="email"
              required />
          </div>

          <div class="form-item">
            <label for="password">Password</label>
            <input id="password" name="password" class="input" type="password" placeholder="••••••••" v-model="password"
              required />
          </div>

          <div>
            <button type="submit" class="btn">Sign In</button>
          </div>
        </form>

        <div class="small-meta" aria-hidden="false">
          <span>Don't have an account?</span>
          <router-link class="redirect-text" to="/signup">Sign up</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useMainStore } from '@/stores/mainStore';

const email = ref('');
const password = ref('');
const message = ref('');
const router = useRouter();

const mainStore = useMainStore()

// URL of your Go backend's login endpoint
const API_URL = 'http://localhost:9669';

async function onSubmit() {
  console.log(email.value, password.value);

  if (!email.value || !password.value) {
    message.value = 'Please enter credentials';
    return;
  }
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const user = await response.json();

    //store global data in pinia
    // mainStore.user.id = user.id
    // mainStore.user.email = user.email
    // mainStore.user.fullname = user.fullname

    mainStore.$patch({
      user: {
        id: user.id,
        email: user.email,
        fullname: user.fullname
      }
    })


    // Redirect to the chat page
    router.push('/chat');
  } catch (err) {
    message.value = 'Login failed: ' + err.message;
  }
}
</script>

<style scoped>
:root {
  --bg-muted: rgba(100, 100, 110, 0.08);
  --card-bg: #0f1724;
  --foreground: #0f1724;
  --muted-foreground: #6b7280;
  --primary: #7c3aed;
  --primary-foreground: #ffffff;
  --border: #e6e7ea;
  --card-contrast: #ffffff;
  --input-bg: #fff;
  --input-border: #d1d5db;
  --shadow: 0 10px 30px rgba(2, 6, 23, 0.08);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}


html,
body {
  height: 100%;
  margin: 0;
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  color: var(--foreground);
}

.min-h-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: var(--bg-muted);
}

.container {
  width: 100%;
  max-width: 420px;
  box-sizing: border-box;
}

.card-wrap {
  background: var(--card-contrast);
  border-radius: 20px;
  box-shadow: var(--shadow);
  padding: 2rem;
  border: 1px solid var(--border);
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.logo-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: hsl(210 100% 50%);
  border-radius: 16px;
  margin-bottom: 1rem;
}

.logo-circle svg {
  width: 36px;
  height: 40px;
  display: block;
  fill: white;
}

h1 {
  margin: 0 0 0.5rem 0;
  line-height: 1.1;
  font-weight: 700;
  color: #0f1724;
}

p.lead {
  margin: 0;
  color: var(--muted-foreground);
}

.form-item {
  margin-bottom: 18px;
}

label {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 0.875rem;
  color: #374151;
  font-weight: 600;
}

.input {
  width: 100%;
  height: 44px;
  padding: 0 0.75rem;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  background: var(--input-bg);
  box-sizing: border-box;
  font-size: 1rem;
  outline: none;
  transition: box-shadow .12s ease, border-color .12s ease;
}

.input:focus {
  box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.08);
  border-color: var(--primary);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 44px;
  border-radius: 8px;
  background: hsl(210 100% 50%);
  color: white;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform .06s ease, box-shadow .06s ease;
}

.btn:active {
  transform: translateY(1px);
}

.small-meta {
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--muted-foreground);
}

.redirect-text {
  color: hsl(210 100% 50%);
  text-decoration: none;
  font-weight: 600;
  margin-left: 0.25rem;
}

.redirect-text:hover {
  text-decoration: underline;
}

@media (max-width:420px) {
  .card-wrap {
    padding: 1.5rem;
    border-radius: 14px;
  }
}
</style>