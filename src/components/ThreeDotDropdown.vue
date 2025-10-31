<template>
    <div class="dropdown" ref="root">
        <button class="dots" @click="toggle" :aria-expanded="isOpen.toString()" aria-label="Open menu"
            @keydown.enter.prevent="toggle" @keydown.space.prevent="toggle">
            ⋮
        </button>

        <ul v-show="isOpen" class="menu" role="menu" @keydown.esc="close">
            <li role="menuitem" tabindex="0" @click="select('Group')">New Group</li>
            <li role="menuitem" tabindex="0" @click="select('Profile')">Profile</li>
            <li role="menuitem" tabindex="0" @click="select('Settings')">Settings</li>
            <li role="menuitem" tabindex="0" @click="select('Logout')">Logout</li>
        </ul>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// emits a "select" event with the chosen action string
const emit = defineEmits(['select'])

const isOpen = ref(false)
const root = ref(null)

function toggle() {
    isOpen.value = !isOpen.value
}
function close() {
    isOpen.value = false
}

function select(action) {
    emit('select', action)
    close()
}

function onDocumentClick(e) {
    if (!root.value) return
    if (!root.value.contains(e.target)) close()
}

onMounted(() => {
    document.addEventListener('click', onDocumentClick)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', onDocumentClick)
})
</script>

<style scoped>
.dropdown {
    position: relative;
    display: inline-block;
}

.dots {
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    padding: 6px;
}

.menu {
    position: absolute;
    right: 0;
    margin-top: 6px;
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
    list-style: none;
    padding: 6px 0;
    min-width: 140px;
}

.menu li {
    padding: 8px 12px;
    cursor: pointer;
    color: #111827;
}

.menu li:hover,
.menu li:focus {
    background: #f3f4f6;
    outline: none;
}
</style>
