<script setup>import { ref, onMounted } from 'vue'; import { useRouter } from 'vue-router'; import { api, unwrap } from '../../services/api'; import { ChevronRight, ClipboardList } from 'lucide-vue-next'; const router = useRouter(), items = ref([]), filter = ref('ALL'); onMounted(async () => { try { items.value = unwrap(await api.tasks()) } catch { } });

const statuses = { PENDING_CUSTOMER: 'Menunggu konfirmasi', ACCEPTED: 'Disetujui', IN_PROGRESS: 'Sedang dikerjakan', COMPLETED: 'Selesai', CANCELLED: 'Dibatalkan', REJECTED: 'Ditolak' };

const filtered = () => filter.value === 'ALL' ? items.value : items.value.filter(x => x.status === filter.value)

</script>
<template>
    <div>
        <h1 class="text-xl font-extrabold">Pekerjaan</h1>
        <p class="mt-1 text-xs text-slate-500">Pantau semua pesanan jasa milikmu.</p>
        <div class="my-4 flex gap-2 overflow-x-auto pb-1"><button
                v-for="f in [{ v: 'ALL', t: 'Semua' }, { v: 'IN_PROGRESS', t: 'Aktif' }, { v: 'COMPLETED', t: 'Selesai' }, { v: 'PENDING_CUSTOMER', t: 'Menunggu' }]"
                :key="f.v" @click="filter = f.v" class="whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold"
                :class="filter === f.v ? 'bg-brand-700 text-white' : 'bg-white text-slate-500'">{{ f.t }}</button></div>
        <div v-if="filtered().length" class="space-y-3"><button v-for="t in filtered()" :key="t.id"
                @click="router.push(`/tasks/${t.id}`)" class="card w-full p-4 text-left">
                <div class="flex items-start justify-between gap-2">
                    <h3 class="text-sm font-bold">{{ t.title }}</h3><span
                        class="rounded-full bg-brand-50 px-2.5 py-1 text-[9px] font-bold text-brand-700">{{
                            statuses[t.status] || t.status }}</span>
                </div>
                <p class="mt-1 text-xs text-slate-500">{{ t.partner_name }}</p>
                <div class="mt-3 flex items-center justify-between"><span
                        class="text-sm font-extrabold text-brand-700">Rp{{ Number(t.agreed_price ||
                            0).toLocaleString('id-ID') }}</span>
                    <ChevronRight :size="17" class="text-slate-300" />
                </div>
            </button></div>
        <div v-else class="empty-state">
            <ClipboardList class="mx-auto mb-2" />Belum ada pekerjaan pada kategori ini.
        </div>
    </div>
</template>
