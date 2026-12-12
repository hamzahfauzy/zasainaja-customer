<script
    setup>    import { ref, onMounted, nextTick } from 'vue'; import { useRoute } from 'vue-router'; import { api, unwrap, errorMessage } from '../../services/api'; import { Send, Paperclip, ArrowLeft } from 'lucide-vue-next'; import { useRouter } from 'vue-router'; const route = useRoute(), router = useRouter(), conversation = ref(null), messages = ref([]), message = ref(''), image = ref(null), imageName = ref(''), error = ref(''), sending = ref(false); async function load() { try { const r = unwrap(await api.conversation(route.params.id)); conversation.value = r.conversation; messages.value = r.messages || [] } catch (e) { error.value = errorMessage(e) } } onMounted(load); function pick(e) { image.value = e.target.files?.[0] || null; imageName.value = image.value?.name || '' } async function send() { if (!message.value.trim() && !image.value) return; sending.value = true; error.value = ''; try { let payload; if (image.value) { payload = new FormData(); payload.append('message', message.value); payload.append('image', image.value) } else payload = { message: message.value }; await api.sendMessage(route.params.id, payload); message.value = ''; image.value = null; imageName.value = ''; await load(); await nextTick() } catch (e) { error.value = errorMessage(e) } finally { sending.value = false } }</script>
<template>
    <div class="flex h-screen flex-col bg-[#eef4f4]">
        <header class="flex items-center gap-3 border-b bg-white px-4 py-3 fixed inset-x-0 top-0 z-40">
            <button @click="router.back()">
                <ArrowLeft :size="20" />
            </button>
            <div class="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
                {{ conversation?.partner_name?.slice(0, 2) || 'MI' }}</div>
            <div>
                <div class="text-sm font-bold">{{ conversation?.partner_name || 'Percakapan' }}</div>
                <div class="text-[10px] text-accent-600">Mitra ZasainAja</div>
            </div>
        </header>
        <div class="flex-1 space-y-3 overflow-y-auto p-4 pt-20 mb-20">
            <div v-for="m in messages" :key="m.id" class="flex"
                :class="m.sender === 'customer' ? 'justify-end' : 'justify-start'">
                <div class="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm shadow-sm"
                    :class="m.sender === 'customer' ? 'rounded-br-md bg-brand-700 text-white' : 'rounded-bl-md bg-white text-slate-700'">
                    <p>{{ m.text || m.message }}</p>
                    <div class="mt-1 text-right text-[9px] opacity-60">{{ m.time }}</div>
                </div>
            </div>
        </div>
        <div class="border-t bg-white p-3 fixed inset-x-0 bottom-0 z-40 safe-bottom">
            <p v-if="error" class="mb-2 text-xs text-rose-600">{{ error }}</p>
            <div v-if="imageName" class="mb-2 text-[11px] text-brand-700">Lampiran: {{ imageName }}</div>
            <form @submit.prevent="send" class="flex items-center gap-2"><label
                    class="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl bg-slate-100 text-slate-600">
                    <Paperclip :size="18" /><input type="file" accept="image/*" class="hidden" @change="pick" />
                </label><input v-model="message" class="field min-w-0 flex-1" placeholder="Tulis pesan..." /><button
                    class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-700 text-white"
                    :disabled="sending">
                    <Send :size="17" />
                </button></form>
        </div>
    </div>
</template>
