<script setup>
import { ref, onMounted } from "vue";
import { api, unwrap } from "../services/api";
import { auth } from "../stores/auth";
import { useRouter } from "vue-router";
import {
  Hammer,
  Palette,
  Monitor,
  Sparkles,
  Car,
  GraduationCap,
  Camera,
  Wrench,
  ArrowRight,
  ClipboardList,
  Star,
  MapPin,
} from "lucide-vue-next";
const storageUrl = import.meta.env.VITE_STORAGE_URL
const router = useRouter(),
  categories = ref([]),
  stats = ref({ active_tasks: 0, completed_tasks: 0 });
const icons = {
  Hammer,
  Palette,
  Monitor,
  Sparkles,
  Car,
  GraduationCap,
  Camera,
  Wrench,
};
onMounted(async () => {
  try {
    categories.value = unwrap(await api.categories());
    stats.value = unwrap(await api.dashboard());
  } catch {}
});
</script>
<template>
  <div>
    <section
      class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-accent-600 p-5 text-white"
    >
      <div class="relative z-10">
        <p class="text-sm text-brand-100">Halo, selamat datang 👋</p>
        <h1 class="mt-1 text-2xl font-extrabold">
          {{ auth.state.user?.name || "Pelanggan" }}!
        </h1>
        <p class="mt-2 max-w-[240px] text-xs leading-relaxed text-brand-50">
          Butuh bantuan? Temukan mitra jasa terpercaya di dekatmu.
        </p>
        <button
          @click="router.push('/search/1')"
          class="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-brand-800"
        >
          Cari jasa sekarang <ArrowRight :size="15" />
        </button>
      </div>
      <div
        class="absolute -right-8 -top-8 h-40 w-40 rounded-full border-[22px] border-white/10"
      ></div>
      <div
        class="absolute -bottom-16 right-12 h-40 w-40 rounded-full bg-white/10"
      ></div>
    </section>
    <div class="mt-5 grid grid-cols-2 gap-3">
      <div class="card flex items-center gap-3 p-4">
        <div class="rounded-xl bg-blue-50 p-2.5 text-blue-600">
          <ClipboardList :size="20" />
        </div>
        <div>
          <div class="text-2xl font-extrabold">
            {{ stats.active_tasks || 0 }}
          </div>
          <div class="text-[11px] text-slate-500">Pekerjaan aktif</div>
        </div>
      </div>
      <div class="card flex items-center gap-3 p-4">
        <div class="rounded-xl bg-accent-50 p-2.5 text-accent-600">
          <Star :size="20" />
        </div>
        <div>
          <div class="text-2xl font-extrabold">
            {{ stats.completed_tasks || 0 }}
          </div>
          <div class="text-[11px] text-slate-500">Pekerjaan selesai</div>
        </div>
      </div>
    </div>
    <section class="mt-7">
      <div class="mb-3 flex items-center justify-between">
        <h2 class="section-title">Kategori layanan</h2>
        <span class="text-xs text-slate-400">Pilih kebutuhanmu</span>
      </div>
      <div class="grid grid-cols-3 gap-2">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="router.push(`/search/${cat.id}`)"
          class="flex flex-col items-center gap-2 rounded-2xl bg-white p-3 shadow-sm transition hover:-translate-y-0.5"
        >
          <div
            class="grid h-12 w-12 place-items-center rounded-2xl"
            :class="cat.color || 'bg-brand-50 text-brand-700'"
          >
            <img :src="storageUrl + cat.icon" alt="" style="width: 32px; height: 32px;">
          </div>
          <span
            class="line-clamp-2 text-center text-[10px] font-semibold leading-tight text-slate-600"
            >{{ cat.name }}</span
          >
        </button>
      </div>
    </section>
    <section class="mt-7">
      <h2 class="section-title mb-3">Akses cepat</h2>
      <div class="grid grid-cols-3 gap-3">
        <button @click="router.push('/profile')" class="card p-3 text-left">
          <div class="mb-2 text-xl">👤</div>
          <div class="text-xs font-bold">Profil</div>
          <div class="mt-1 text-[10px] text-slate-400">Data akun</div></button
        ><button @click="router.push('/tasks')" class="card p-3 text-left">
          <div class="mb-2 text-xl">🧾</div>
          <div class="text-xs font-bold">Riwayat Jasa</div>
          <div class="mt-1 text-[10px] text-slate-400">
            Daftar pekerjaan
          </div></button
        ><button @click="router.push('/reviews')" class="card p-3 text-left">
          <div class="mb-2 text-xl">⭐</div>
          <div class="text-xs font-bold">Ulasan</div>
          <div class="mt-1 text-[10px] text-slate-400">Penilaianmu</div>
        </button>
      </div>
    </section>
    <div
      class="mt-6 flex items-center gap-2 rounded-2xl bg-amber-50 p-3 text-xs text-amber-800"
    >
      <MapPin :size="17" /> Mitra terdekat ditampilkan berdasarkan lokasi
      layanan.
    </div>
  </div>
</template>
