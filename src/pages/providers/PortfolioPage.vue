<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api, unwrap } from "../../services/api";
import { MessageCircle, Star, MapPin, ShieldCheck } from "lucide-vue-next";
import { getLocation } from "../../composable/useGeoLocation.js";
const route = useRoute(),
  router = useRouter(),
  loading = ref(true),
  items = ref([]),
  partner = ref({}),
  service = ref({});
onMounted(async () => {
  try {
    await getLocation().then(async coords => {
      const id = route.params.partnerId;
      const port = await  api.portfolios(id, route.query.service_id, coords.latitude, coords.longitude);
      partner.value = port.data.partner;
      items.value = port.data.items;
      service.value = port.data.partner.service;
    }).catch(err => {
      console.error(err.message)
    })
    
  } catch { }
  finally { loading.value = false }
});

const handleMitraClick = async () => {
  try {
    const conversations = await api.conversations();
    const isFound = conversations.data.find(
      (x) =>
        x.partner_id == partner.value.id &&
        x.partner_service_id == service.value.id
    );

    if (isFound) {
      router.push({ path: "/chats/" + isFound.id });
    } else {
      const newConv = await api.createConversation({ partner_id: partner.value.id, partner_service_id: service.value.id });
      router.push({ path: "/chats/" + newConv.data.id });
    }
  } catch {
    console.error("Failed to create conversation");
  }
};
</script>
<template>
  <div>
    <div class="card mb-4 p-4">
      <div class="flex items-center gap-3">
        <div class="grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-lg font-extrabold text-brand-800">
          {{ partner.avatar ?? 'ZA' }}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1">
            <h1 class="font-extrabold">{{ partner.name ?? 'Memuat...' }}</h1>
            <ShieldCheck v-if="partner.verified" :size="15" class="text-brand-600" />
          </div>
          <p class="text-xs text-slate-500">{{ partner.service_name ?? 'Memuat...' }}</p>
          <div class="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
            <span class="flex items-center gap-1 text-amber-600">
              <Star :size="12" fill="currentColor" /> {{ partner.rating ?? 0}} ({{
                partner.reviews ?? 0
              }})
            </span><span class="flex items-center gap-1">
              <MapPin :size="12" /> {{ partner.distance ?? 0}} km
            </span>
          </div>
        </div>
      </div>
      <p class="mt-3 text-xs leading-relaxed text-slate-600">
        {{ partner.description }}
      </p>
      <button @click="handleMitraClick()" class="btn-primary mt-4 w-full">
        <MessageCircle :size="17" /> Hubungi / Chat Mitra
      </button>
    </div>
    <div class="mb-3">
      <h2 class="section-title">Galeri portofolio</h2>
      <p class="mt-1 text-xs text-slate-500">Hasil pekerjaan dari mitra ini.</p>
    </div>
    <div v-if="items.length" class="grid grid-cols-2 gap-3">
      <div v-for="p in items" :key="p.id" class="card overflow-hidden">
        <img :src="p.image_url ||
          p.images?.[0]?.url ||
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600'
          " class="aspect-square w-full object-cover" />
        <div class="p-3">
          <h3 class="text-xs font-bold">{{ p.title }}</h3>
          <p class="mt-1 line-clamp-2 text-[10px] text-slate-500">
            {{ p.description }}
          </p>
        </div>
      </div>
    </div>
    <div v-else class="empty-state">
      <span v-if="loading">
        Sedang memuat...
      </span>
      <span v-else>
        Belum ada portofolio untuk layanan ini.
      </span>
    </div>
  </div>
</template>
