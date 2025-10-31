<template>
    <aside class="sidebar">
        <div class="sidebar-header">
            <div class="sidebar-header-meta">
                <h2>Messages</h2>
                <ThreeDotDropdown @select="handleSelection" />
            </div>
            <div class="search">
                <input v-model="search" placeholder="Search conversations..." />
            </div>
        </div>

        <div class="user-list">
            <button v-for="u in filteredUsers" :key="u.id"
                :class="['user-row', selectedUser && selectedUser.id === u.id ? 'active' : '']"
                @click="$emit('select-user', u)">
                <div class="avatar-wrap">
                    <div class="avatar">{{ u.avatar }}</div>
                    <span v-if="u.online" class="online-dot"></span>
                </div>

                <div class="user-main">
                    <div class="user-top">
                        <div class="name">{{ u.fullname }}</div>
                        <div class="time">{{ u.timestamp }}</div>
                    </div>
                    <div class="last">{{ u.lastMessage }}</div>
                </div>

                <div v-if="u.unread > 0" class="badge">{{ u.unread }}</div>
            </button>
        </div>
    </aside>
</template>

<script setup>
import { computed, ref } from "vue";
import ThreeDotDropdown from "./ThreeDotDropdown.vue";
import { useMainStore } from "@/stores/mainStore";
const props = defineProps({
    users: { type: Array, required: true },
    selectedUser: { type: Object, required: false },
});
const emit = defineEmits(["select-user"]);

const store = useMainStore()

const search = ref("");
const filteredUsers = computed(() => {
    const q = search.value.trim().toLowerCase();
    if (!q) return props.users;
    return props.users.filter(
        (u) =>
            u.name.toLowerCase().includes(q) ||
            (u.lastMessage && u.lastMessage.toLowerCase().includes(q))
    );
});

function handleSelection(action) {
    console.log(action);
    
    switch (action) {
        case 'Logout':
            console.log("logging out");
            store.logout()
            break;
        default:
            break;
    }
}
</script>

<style scoped>
.sidebar {
    width: 30%;
    height: 100vh;
    background: var(--sidebar);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
}

.sidebar-header {
    padding: 16px;
    border-bottom: 1px solid var(--border);
}

.sidebar-header h2 {
    margin: 0 0 0 0;
    font-size: 18px;
    color: var(--text);
}

.search input {
    width: 97%;
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 8px;
    outline: none;
    background: #fafbfd;
}

.sidebar-header-meta {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
}

.three-dot {
    cursor: pointer;
}

.user-list {
    overflow: auto;
    padding-bottom: 16px;
}

.user-row {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border: none;
    text-align: left;
    background: transparent;
    cursor: pointer;
    transition: background .12s;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}

.user-row:hover {
    background: #f6f8fb;
}

.user-row.active {
    background: #eef4ff;
}

.avatar-wrap {
    position: relative;
    width: 44px;
    flex: 0 0 44px;
}

.avatar {
    height: 44px;
    width: 44px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--primary);
    color: #fff;
    font-weight: 600;
}

.online-dot {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #22c55e;
    border: 2px solid var(--sidebar);
}

.user-main {
    flex: 1;
    min-width: 0;
}

.user-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
}

.name {
    font-weight: 600;
    color: var(--text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.time {
    font-size: 12px;
    color: var(--muted);
    flex-shrink: 0;
}

.last {
    font-size: 13px;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 6px;
}

.badge {
    min-width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: var(--primary);
    color: white;
    font-weight: 600;
    padding: 0 6px;
}

.logout {
    margin-bottom: 0;
}
</style>
