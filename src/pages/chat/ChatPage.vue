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
    messages.value = r.messages || [];
    if(messages.value)
    {
      // Setelah API selesai memuat pesan awal
      latestMessageId.value = messages.value.at(-1).id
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
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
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
    const lastResponse = unwrap(await api.sendMessage(route.params.id, payload));
    latestMessageId.value = lastResponse.id
    lastEventId.value = latestMessageId.value;
    message.value = "";
    image.value = null;
    imageName.value = "";
    await load();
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
          <img :src="m.image_url || m.image" alt="" v-if="m.image_url || m.image">
          <p>{{ m.text || m.message }}</p>
          <div class="mt-1 text-right text-[9px] opacity-60">{{ formatDateTime(m.created_at) }}</div>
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
