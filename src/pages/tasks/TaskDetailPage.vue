<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api, unwrap } from "../../services/api";
import {
  CalendarDays,
  MapPin,
  MessageCircle,
  CheckCircle2,
  XCircle,
} from "lucide-vue-next";
const route = useRoute(),
  router = useRouter(),
  task = ref(null),
  confirmModal = ref(false),
  confirmModalText = ref("");
onMounted(async () => {
  load()
});
async function load() {
  try {
    const response = unwrap(await api.task(route.params.id));
    task.value = response.task
  } catch { }
}
async function confirmTask(task) {
  const msg = "Apakah Anda yakin ingin mengonfirmasi pekerjaan ini?"
  confirmModalText.value = msg;
  confirmModal.value = true;
}

const handleChatClick = async () => {
  try {
    const conversations = await api.conversations();
    const isFound = conversations.data.find((x) => x.partner_id == task.value.partner_id);

    if (isFound) {
      router.push({ path: "/chats/" + isFound.id });
    } else {
      router.push({ path: "/chats" });
    }
  } catch {
    console.error("Failed to create conversation");
  }
};

async function acceptConfirmModal() {
  confirmModal.value = false;
  try {
    await api.confirmationTask(task.value.id)
    load()
  } catch { }
}
const status = {
  PENDING_CUSTOMER: "Menunggu konfirmasi",
  ACCEPTED: "Disetujui",
  IN_PROGRESS: "Sedang dikerjakan",
  COMPLETED: "Selesai",
  CANCELLED: "Dibatalkan",
  REJECTED: "Ditolak",
};
</script>
<template>
  <div v-if="task">
    <div class="card p-4">
      <span class="rounded-full bg-brand-50 px-3 py-1 text-[10px] font-bold text-brand-700">{{ status[task.status] ||
        task.status }}</span>
      <h1 class="mt-3 text-xl font-extrabold">{{ task.title }}</h1>
      <p class="mt-1 text-sm text-slate-500">Mitra: {{ task.partner_name }}</p>
      <div class="my-4 border-t"></div>
      <div class="flex items-center justify-between">
        <span class="text-xs text-slate-500">Nilai pekerjaan</span><b class="text-lg text-brand-700">Rp{{
          Number(task.agreed_price || 0).toLocaleString("id-ID") }}</b>
      </div>
      <p class="mt-4 text-xs font-bold">Deskripsi pekerjaan</p>
      <p class="mt-1 text-sm leading-relaxed text-slate-600">
        {{ task.description }}
      </p>
      <div class="mt-4 space-y-2 text-xs text-slate-500">
        <div class="flex items-center gap-2">
          <CalendarDays :size="15" /> Jadwal: {{ task.scheduled_at || "-" }} –
          {{ task.expected_completion_at || "-" }}
        </div>
        <div class="flex items-center gap-2">
          <MapPin :size="15" /> {{ task.address || "-" }}
        </div>
      </div>
    </div>
    <button @click="handleChatClick" class="btn-secondary mt-3 mb-2 w-full">
      <MessageCircle :size="16" /> Chat Mitra
    </button>
    <div v-if="task.status == 'PENDING_CUSTOMER'">
      <button @click="confirmTask(task)" class="btn-primary w-full">
        <CheckCircle2 :size="16" /> Konfirmasi
      </button>
    </div>
    <div v-if="['ACCEPTED', 'IN_PROGRESS'].includes(task.status)" class="mt-3 grid grid-cols-2 gap-3">
      <button @click="router.push(`/tasks/${task.id}/confirmation`)" class="btn-primary w-full">
        <CheckCircle2 :size="16" /> Selesai
      </button><button @click="router.push(`/tasks/${task.id}/cancel`)" class="btn-secondary w-full text-rose-600">
        <XCircle :size="16" /> Batalkan
      </button>
    </div>
    <div v-else-if="task.status === 'COMPLETED'"
      class="mt-4 rounded-xl bg-accent-50 p-3 text-center text-xs font-semibold text-accent-700">
      Pekerjaan telah selesai.
    </div>
  </div>
  <div v-else class="empty-state">Memuat detail pekerjaan...</div>

  <!-- Show / hide the modal -->
  <div v-if="confirmModal" class="fixed inset-0 z-50 flex items-center justify-center">
    <!-- The backdrop -->
    <div class="fixed inset-0 bg-gray-900 opacity-40"></div>

    <!-- Where the actual content goes -->
    <div class="fixed inset-0 flex items-center justify-center ">
      <div class="bg-white text-black rounded-xl shadow-soft">
        <div class="py-10 px-20">
          <div class="text-md">{{ confirmModalText }}</div>
          <div class="flex gap-3 mt-4">
            <button class="py-2 text-sm btn-primary" @click="acceptConfirmModal()">Ya</button>
            <button class="py-2 text-sm btn-primary bg-amber-700" @click="confirmModal = false">Tidak</button>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>
