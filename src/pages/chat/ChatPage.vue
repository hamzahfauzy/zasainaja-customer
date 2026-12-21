<script setup>
import { ref, onMounted, nextTick, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { api, unwrap, errorMessage } from "../../services/api";
import { Send, Paperclip, ArrowLeft } from "lucide-vue-next";
import { useRouter } from "vue-router";
import { auth } from "../../stores/auth.js";
import { useConversationSse } from "../../composable/useConversationSse.js";
const route = useRoute(),
  router = useRouter(),
  conversation = ref(null),
  messages = ref([]),
  message = ref(""),
  image = ref(null),
  list = ref(null),
  imageName = ref(""),
  error = ref(""),
  sending = ref(false);
// Setelah API selesai memuat pesan awal
const latestMessageId = ref(0)
const sseUrl = import.meta.env.VITE_SSE_URL
const money = v => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(v || 0)
const {
  connected,
  connecting,
  lastEventId,
  err,
  start,
  stop,
} = useConversationSse({
  url: sseUrl,

  // Sesuaikan dengan tempat penyimpanan token aplikasimu
  getToken: () => auth.state.token,

  // Gunakan cursor global hasil sinkronisasi pesan awal
  after: 0,

  async onMessage(message) {
    // Hanya tampilkan pesan untuk percakapan aktif
    if (
      Number(message.conversation_id) !==
      Number(route.params.id)
    ) {
      return;
    }

    // Hindari pesan duplikat
    const exists = messages.value.some(
      item => Number(item.id) === Number(message.id)
    );

    if (exists) return;

    message.message = JSON.parse(message.message)

    messages.value.push(message);

    await nextTick();

    // Scroll ke bawah
    if (list.value) {
      list.value.scrollTo({
        top: list.value.scrollHeight,
        behavior: "smooth"
      });
    }
  },

  onEvent(event) {
    console.log('SSE Event:', event);
  },
});
async function load() {
  try {
    const r = unwrap(await api.conversation(route.params.id));
    conversation.value = r.conversation;
    messages.value = r.messages.map(m => ({ ...m, message: JSON.parse(m.message) })) || [];
    if (messages.value) {
      // Setelah API selesai memuat pesan awal
      latestMessageId.value = messages.value.length ? messages.value.at(-1).id : 0
      lastEventId.value = latestMessageId.value;
    }
    await nextTick();
    if (list.value) list.value.scrollTop = list.value.scrollHeight;
    start()
  } catch (e) {
    error.value = errorMessage(e);
  }
}

onUnmounted(() => {
  stop();
});

function formatDateTime(_date) {
  const date = new Date(_date)
  return new Intl.DateTimeFormat(navigator.language, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(date)
}
onMounted(load);
function pick(e) {
  image.value = e.target.files?.[0] || null;
  imageName.value = image.value?.name || "";
}
async function send() {
  if (!message.value.trim() && !image.value) return;
  sending.value = true;
  error.value = "";
  try {
    let payload;
    if (image.value) {
      payload = new FormData();
      payload.append("message", message.value);
      payload.append("image", image.value);
    } else payload = { message: message.value };
    await api.sendMessage(route.params.id, payload);
    message.value = "";
    image.value = null;
    imageName.value = "";
    await nextTick();
  } catch (e) {
    error.value = errorMessage(e);
  } finally {
    sending.value = false;
  }
}
</script>
<template>
  <div class="flex h-screen flex-col bg-[#eef4f4]">
    <header class="flex items-center gap-3 border-b bg-white px-4 py-3 fixed inset-x-0 top-0 z-40">
      <button @click="router.back()">
        <ArrowLeft :size="20" />
      </button>
      <div class="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
        {{ conversation?.partner_name?.slice(0, 2) || "MI" }}
      </div>
      <div>
        <div class="text-sm font-bold">
          {{ conversation?.partner_name || "Percakapan" }}
        </div>
        <div class="text-[10px] text-accent-600">Mitra ZasainAja</div>
      </div>
    </header>
    <div ref="list" class="flex-1 space-y-3 overflow-y-auto p-4 mb-20" style="margin-top: 62px;">
      <div v-for="m in messages" :key="m.id" class="flex"
        :class="m.sender === 'customer' || m.sender_id == conversation.customer_id ? 'justify-end' : 'justify-start'">
        <div class="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm shadow-sm" :class="m.sender === 'customer' || m.sender_id == conversation.customer_id
          ? 'rounded-br-md bg-brand-700 text-white'
          : 'rounded-bl-md bg-white text-slate-700'
          ">

          <div v-if="m.message_type == 'TASK'">

            <div class="p-2 rounded-xl"
              :class="m.sender === 'customer' || m.sender_id == conversation?.customer_id ? 'bg-blue-700' : 'bg-slate-200'">
              <p class="font-bold">{{ m.message.title }}</p>
              <div class="flex font-bold justify-between gap-1 flex-1">
                <p class="text-[10px]">{{ formatDateTime(m.message.scheduled_at) }}</p>
                <p>-</p>
                <p class="text-[10px]">{{ formatDateTime(m.message.expected_completion_at) }}</p>
              </div>
              <p class="text-[12px] line-clamp-2">{{ m.message.description }}</p>
              <div class="flex font-bold justify-between gap-1 flex-1 items-center mt-2">
                <span class="font-bold px-3 py-1 rounded-xl text-xs"
                  :class="m.sender === 'customer' || m.sender_id == conversation?.customer_id ? 'bg-blue-500 text-white' : 'bg-white text-slate-700'">{{
                    money(m.message.agreed_price) }}</span>
                <button @click="() => router.push('/tasks/' + m.message.task_id)"
                  class="font-bold px-3 py-1 rounded-xl text-xs"
                  :class="m.sender === 'customer' || m.sender_id == conversation?.customer_id ? 'bg-white text-slate-700' : 'bg-blue-500 text-white'">Lihat
                  Detail</button>
              </div>

            </div>
            <p class="mt-1 text-right text-[9px]" :class="'text-slate-400'">
              {{ formatDateTime(m.created_at) }}
            </p>

          </div>
          <div v-else>
            <img class="max-h-60 rounded-xl object-cover" :src="m.image_url || m.image" alt=""
              v-if="m.image_url || m.image">
            <p>{{ m.message.text }}</p>
            <p class="mt-1 text-right text-[9px]"
              :class="m.sender === 'customer' || m.sender_id == conversation?.customer_id ? 'text-blue-100' : 'text-slate-400'">
              {{ formatDateTime(m.created_at) }}
            </p>
          </div>

        </div>
      </div>
    </div>
    <div class="border-t bg-white p-3 fixed inset-x-0 bottom-0 z-40 safe-bottom">
      <p v-if="error" class="mb-2 text-xs text-rose-600">{{ error }}</p>
      <div v-if="imageName" class="mb-2 text-[11px] text-brand-700">
        Lampiran: {{ imageName }}
      </div>
      <form @submit.prevent="send" class="flex items-center gap-2">
        <label class="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl bg-slate-100 text-slate-600">
          <Paperclip :size="18" /><input type="file" accept="image/*" class="hidden" @change="pick" />
        </label><input v-model="message" class="field min-w-0 flex-1" placeholder="Tulis pesan..." /><button
          class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-700 text-white" :disabled="sending">
          <Send :size="17" />
        </button>
      </form>
    </div>
  </div>
</template>
