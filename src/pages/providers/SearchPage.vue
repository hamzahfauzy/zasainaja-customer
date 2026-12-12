<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router'; import { api, unwrap } from '../../services/api';
import { Star, MapPin, ChevronRight, ShieldCheck } from 'lucide-vue-next';
const route = useRoute(), router = useRouter(), items = ref([]), loading = ref(true), category = ref(''), currentLocation = ref(null), dashboardData = ref({ employee: { placement: { lat: 0, lng: 0, radius: 0 } } });
async function load() {
    loading.value = true;
    try {
        items.value = unwrap(await api.partners(route.params.serviceId));
        category.value = items.value[0]?.service_name || 'Mitra jasa'

        getLocation().then(location => {
            console.log('Current location:', location);
        }).catch(err => {
            console.error(err.message)
        })

    } catch { }
    finally { loading.value = false }
}

onMounted(load);
watch(() => route.params.serviceId, load)

function getLocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Browser tidak mendukung akses lokasi.'))
            return
        }

        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude, accuracy } = position.coords

                currentLocation.value = {
                    latitude,
                    longitude
                }

                resolve(currentLocation.value)
            },
            error => {
                let message = 'Gagal mendapatkan lokasi Anda.'

                if (error.code === 1) {
                    message = 'Izin lokasi ditolak. Aktifkan izin lokasi untuk melanjutkan absensi.'
                } else if (error.code === 2) {
                    message = 'Lokasi tidak tersedia. Periksa GPS atau koneksi perangkat Anda.'
                } else if (error.code === 3) {
                    message = 'Pengambilan lokasi melewati batas waktu. Silakan coba lagi.'
                }

                reject(new Error(message))
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        )
    })
}

</script>
<template>
    <div>
        <div class="mb-4">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand-700">Temukan mitra</p>
            <h1 class="mt-1 text-xl font-extrabold">{{ category }}</h1>
            <p class="mt-1 text-xs text-slate-500">Mitra jasa terdekat sesuai kategori pilihanmu.</p>
        </div>
        <div v-if="loading" class="empty-state">Memuat daftar mitra...</div>
        <div v-else-if="!items.length" class="empty-state">Belum ada mitra untuk kategori ini.</div>
        <div v-else class="space-y-3"><button v-for="p in items" :key="p.id"
                @click="router.push({ path: `/partners/${p.id}/portfolios`, query: { service_id: route.params.serviceId } })"
                class="card flex w-full gap-3 p-3 text-left">
                <div
                    class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-100 to-accent-50 text-lg font-extrabold text-brand-800">
                    {{ p.avatar || p.name?.slice(0, 2) }}</div>
                <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1">
                        <h3 class="truncate text-sm font-bold">{{ p.name }}</h3>
                        <ShieldCheck v-if="p.verified" :size="14" class="shrink-0 text-brand-600" />
                    </div>
                    <p class="mt-0.5 text-xs text-slate-500">{{ p.service_name }}</p>
                    <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-500"><span
                            class="flex items-center gap-1 text-amber-600">
                            <Star :size="12" fill="currentColor" /> {{ p.rating }} ({{ p.reviews }})
                        </span><span class="flex items-center gap-1">
                            <MapPin :size="12" /> {{ p.distance }} km · {{ p.address }}
                        </span></div>
                    <p class="mt-2 text-xs font-bold text-brand-700">{{ p.price }}</p>
                </div>
                <ChevronRight class="mt-4 shrink-0 text-slate-300" :size="18" />
            </button></div>
    </div>
</template>
