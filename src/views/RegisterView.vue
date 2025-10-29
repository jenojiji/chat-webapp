<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

// Reactive variables for the form inputs
const fullname = ref('');
const email = ref('')
const password = ref('');
const message = ref('');
const router = useRouter();

// URL of your Go backend's register endpoint
const API_URL = 'http://localhost:9669';

async function onSubmit() {
  console.log(email.value, password.value, fullname.value);

  if (!email.value || !password.value) {
    message.value = 'Please complete both fields';
    return;
  }
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullname: fullname.value,
        email: email.value,
        password: password.value,
      }),
    });

    if (!response.ok) {
      throw new Error(await response.text());
    }

    message.value = 'Account created! Redirecting to login...';
    setTimeout(() => router.push('/chat'), 1500);
  } catch (err) {
    message.value = 'Registration failed: ' + err.message;
  }
}
</script>

<template>
  <div class="min-h-screen">
    <div class="container">
      <div class="header">
        <div class="logo-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>

        <h1>Create account</h1>
        <p class="lead">Sign up to start chatting</p>
      </div>

      <div class="card-wrap" role="region" aria-label="Create account form">
        <form @submit.prevent="onSubmit" class="form" novalidate>
          <div class="form-item">
            <label for="name">Full Name</label>
            <input id="name" name="name" class="input" type="text" placeholder="John Doe" v-model="fullname" required />
          </div>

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
            <button type="submit" class="btn">Create Account</button>
          </div>
        </form>

        <div class="small-meta" aria-hidden="false">
          <span>Already have an account?</span>
          <router-link class="redirect-text" to="/signin">Sign in</router-link>
        </div>
      </div>
    </div>
  </div>
</template>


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

.form {}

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
