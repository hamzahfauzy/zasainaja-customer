<script setup>
import { ref, onMounted } from 'vue'; import { useRouter } from 'vue-router'; import { api, unwrap } from '../../services/api'; import { MessageCircle, ChevronRight } from 'lucide-vue-next'; const router = useRouter(), items = ref([]); onMounted(async () => { try { items.value = unwrap(await api.conversations()) } catch { } })

const lastMessage = (c) => {
    try {
        const message = JSON.parse(c.last_message)
        return message.message_type === 'TASK' ? "[Pekerjaan] " + message.title : message.text
    } catch {
        return ''
    }
}

</script>
<template>
    <div>
        <h1 class="text-xl font-extrabold">Pesan</h1>
        <p class="mt-1 mb-4 text-xs text-slate-500">Percakapan aktif dengan mitra jasa.</p>
        <div v-if="items.length" class="space-y-2"><button v-for="c in items" :key="c.id"
                @click="router.push(`/chats/${c.id}`)" class="card flex w-full items-center gap-3 p-3 text-left">
                <div
                    class="grid h-12 w-12 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">
                    {{ c.partner_name?.slice(0, 2).toUpperCase() }}</div>
                <div class="min-w-0 flex-1">
                    <div class="flex justify-between gap-2">
                        <h3 class="truncate text-sm font-bold">{{ c.partner_name }}</h3><span
                            class="text-[10px] text-slate-400">{{ c.time }}</span>
                    </div>
                    <p class="mt-1 truncate text-xs text-slate-500">{{ lastMessage(c) }}</p>
                </div><span v-if="c.unread_count"
                    class="grid h-5 min-w-5 place-items-center rounded-full bg-brand-700 px-1 text-[10px] font-bold text-white">{{
                        c.unread_count }}</span>
                <ChevronRight :size="17" class="text-slate-300" />
            </button></div>
        <div v-else class="empty-state">
            <MessageCircle class="mx-auto mb-2" />Belum ada percakapan.
        </div>
    </div>
</template>
