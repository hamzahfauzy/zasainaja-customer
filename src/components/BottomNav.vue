<script setup>
import {
  House,
  Search,
  MessageCircle,
  ClipboardList,
  UserRound,
} from "lucide-vue-next";
import { useRoute, useRouter } from "vue-router";
import { badge } from "../stores/badge";
const route = useRoute(),
  router = useRouter();
const items = [
  { to: "/", label: "Beranda", icon: House },
  //   { to: "/search/1", label: "Cari Jasa", icon: Search },
  { to: "/chats", label: "Chat", icon: MessageCircle, notify: true, notifyCount: 9 },
  { to: "/tasks", label: "Pekerjaan", icon: ClipboardList },
  { to: "/profile", label: "Profil", icon: UserRound },
];

</script>
<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-30 border-t border-slate-100 bg-white/95 px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
    <div class="mx-auto flex max-w-2xl justify-around">
      <button v-for="it in items" :key="it.to" @click="router.push(it.to)"
        class="flex relative min-w-[58px] flex-col items-center gap-1 rounded-xl px-2 py-1 text-[10px] font-semibold"
        :class="(it.to === '/' ? route.path === '/' : route.path.startsWith(it.to))
          ? 'text-brand-700'
          : 'text-slate-400'
          ">
        <component :is="it.icon" :size="20" :stroke-width="2.2" />
        <span v-if="it.notify && badge.state.chats" class="absolute right-3 top-0 flex h-2 w-2 p-2 items-center justify-center rounded-full bg-red-500 text-white">{{badge.state.chats}}</span>
        <span>{{it.label}}</span>
      </button>
    </div>
  </nav>
</template>
