<script setup>
import AppHeader from "../components/AppHeader.vue";
import BottomNav from "../components/BottomNav.vue";
</script>
<template>
  <div class="min-h-screen">
    <AppHeader />
    <main class="mx-auto min-h-[calc(100vh-64px)] max-w-2xl px-4 pb-28 pt-5">
      <RouterView v-slot="{ Component }"
        ><Transition name="page" mode="out-in"
          ><component :is="Component" /></Transition
      ></RouterView>
    </main>
    <BottomNav />
  </div>
</template>
