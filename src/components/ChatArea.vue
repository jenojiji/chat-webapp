<template>
    <main class="chat-area" v-if="user">
        <!-- Header -->
        <header class="chat-header">
            <div class="user-info">
                <div class="avatar">{{ user.avatar }}</div>
                <div>
                    <div class="name">{{ user.fullname }}</div>
                    <div class="status">{{ user.online ? "Online" : "Offline" }}</div>
                </div>
            </div>

            <div class="actions">
                <button class="icon-btn" title="Call">📞</button>
                <button class="icon-btn" title="Video">🎥</button>
                <button class="icon-btn" title="More">⋯</button>
            </div>
        </header>

        <!-- Messages -->
        <section class="messages" ref="messagesWrap">
            <div v-for="m in messages" :key="m.id" :class="['message-row', isMessageSent(m) ? 'sent' : 'received']">
                <div class="message-bubble">
                    <div class="message-text">{{ m.Content }}</div>
                    <div class="message-time">{{ formatTime(m.CreatedAt) }}</div>
                </div>
            </div>
        </section>

        <!-- Input -->
        <footer class="input-area">
            <textarea v-model="draft" @keydown.enter.prevent="onEnter" @keydown.shift.enter.stop
                placeholder="Type a message..." rows="1" ref="inputEl"></textarea>
            <button class="send-btn" @click="send">
                ➤
            </button>
        </footer>
    </main>
    <div class="sub-section" v-else>
        <p>Please select a conversation</p>
    </div>
</template>

<script setup>
import { ref, watch, nextTick } from "vue";
import { useMainStore } from "@/stores/mainStore";
const props = defineProps({
    user: { type: Object, required: true },
    messages: { type: Array, required: true },
});
const emit = defineEmits(["send-message"]);
const store = useMainStore()
const draft = ref("");
const inputEl = ref(null);
const messagesWrap = ref(null);

function send() {
    const text = draft.value.trim();
    if (!text) return;
    emit("send-message", text);
    draft.value = "";
    focusInput();
    scrollToBottom();
}

function onEnter(e) {
    // if Shift+Enter --> allow newline
    if (e.shiftKey) return;
    send();
}

function focusInput() {
    nextTick(() => {
        inputEl.value && inputEl.value.focus();
    });
}

function scrollToBottom() {
    nextTick(() => {
        const el = messagesWrap.value;
        if (el) el.scrollTop = el.scrollHeight;
    });
}

watch(
    () => props.messages.length,
    () => {
        scrollToBottom();
    }
);

// scroll on mount
nextTick(scrollToBottom);

function isMessageSent(message) {
    return message.SenderID.toString() === store.user.id.toString()
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}
</script>

<style scoped>
.chat-area {
    width: 70%;
    height: 100vb;
    flex: 1;
    display: flex;
    flex-direction: column;
    background: linear-gradient(#fafbfc, #fbfdff);
    border-left: 1px solid var(--border);
}

.chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border);
    background: var(--card);
}

.user-info {
    display: flex;
    gap: 12px;
    align-items: center;
}

.user-info .avatar {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--primary);
    color: white;
    font-weight: 600;
}

.name {
    font-weight: 700;
}

.status {
    font-size: 13px;
    color: var(--muted);
}

.actions .icon-btn {
    border: none;
    background: transparent;
    font-size: 16px;
    margin-left: 8px;
    cursor: pointer;
}

.messages {
    flex: 1;
    padding: 16px;
    overflow: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #f7f9fb;
}

.message-row {
    display: flex;
}

.message-row.sent {
    justify-content: flex-end;
}

.message-row.received {
    justify-content: flex-start;
}

.message-bubble {
    max-width: 70%;
    padding: 10px 12px;
    border-radius: 16px;
    box-shadow: 0 1px 0 rgba(0, 0, 0, 0.03);
}

.message-row.sent .message-bubble {
    background: var(--sent-bg);
    color: var(--text);
    border-bottom-right-radius: 4px;
}

.message-row.received .message-bubble {
    background: var(--recv-bg);
    color: var(--text);
    border-bottom-left-radius: 4px;
}

.message-text {
    white-space: pre-wrap;
    word-break: break-word;
}

.message-time {
    font-size: 11px;
    color: var(--muted);
    margin-top: 6px;
}

.input-area {
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 12px;
    border-top: 1px solid var(--border);
    background: var(--card);
}

.input-area textarea {
    flex: 1;
    resize: none;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid var(--border);
    outline: none;
    font-size: 14px;
    font-family: inherit;
    max-height: 120px;
    min-height: 38px;
}

.send-btn {
    width: 44px;
    height: 44px;
    border-radius: 22px;
    border: none;
    background: var(--primary);
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
}

.sub-section {
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.sub-section p {
    font-family: Arial, Helvetica, sans-serif;
    font-weight: 400;
    font-size: 18px;
    text-align: center;
    margin-left: 15rem;
}
</style>
