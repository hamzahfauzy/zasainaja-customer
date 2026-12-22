<script setup>
import { Bell, ArrowLeft } from "lucide-vue-next";
import { useRouter } from "vue-router";
import Brand from "./Brand.vue";
import { badge } from "../stores/badge.js";
const router = useRouter();
defineProps({ title: String, back: Boolean });
</script>
<template>
  <header
    class="sticky top-0 z-20 border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur"
  >
    <div class="mx-auto flex max-w-2xl items-center justify-between">
      <div class="flex items-center gap-3">
        <button
          v-if="back"
          @click="router.back()"
          class="rounded-xl p-2 text-slate-600"
        >
          <ArrowLeft :size="20" /></button
        ><Brand v-if="!title" />
        <div v-else class="text-base font-bold">{{ title }}</div>
      </div>
      <button
        @click="router.push('/notifications')"
        class="relative rounded-xl bg-brand-50 p-2.5 text-brand-700"
      >
        <span v-if="badge.state.notifications" class="absolute text-[10px] right-0 top-0 flex h-2 w-2 p-2 items-center justify-center rounded-full bg-red-500 text-white">{{badge.state.notifications}}</span>
        <Bell :size="19" />
      </button>
    </div>
  </header>
</template>
