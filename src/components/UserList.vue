<template>
  <div class="users-list">
    <div v-if="users.length === 0" class="small muted">No other users online.</div>
    <div
      v-for="user in users"
      :key="user.id"
      class="user"
      @click="$emit('selectUser', user)"
    >
      <strong>{{ user.username }}</strong>
      <div class="small">id: {{ user.id }}</div>
    </div>
  </div>
</template>

<script setup>
// This component receives the list of users as a "prop" from its parent
defineProps({
  users: Array,
});
// It emits a custom event "selectUser" when a user is clicked
defineEmits(['selectUser']);
</script>