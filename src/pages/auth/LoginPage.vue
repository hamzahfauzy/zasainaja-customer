<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { auth } from "../../stores/auth";
import { api, errorMessage } from "../../services/api";
import Brand from "../../components/Brand.vue";
const router = useRouter(),
  phone = ref(""),
  password = ref(""),
  loading = ref(false),
  error = ref("");
async function submit() {
  loading.value = true;
  error.value = "";
  try {
    const token = window.NativeApp?.getFcmToken?.() || ''
    await auth.login({ phone: phone.value, password: password.value, app: 'customer' });

    await api.updateFcmToken({token, app_type: 'customer'})
    router.replace("/");
  } catch (e) {
    error.value = errorMessage(e);
  } finally {
    loading.value = false;
  }
}
</script>
<template>
  <div class="flex min-h-screen items-center justify-center px-5 py-10">
    <div class="w-full max-w-sm">
      <div class="mb-9 flex justify-center"><Brand /></div>
      <div class="card p-6">
        <h1 class="text-2xl font-extrabold text-center">Selamat datang!</h1>
        <p class="mt-1 text-sm text-slate-500 text-center">
          Masuk untuk menemukan jasa terbaik di sekitarmu.
        </p>
        <form class="mt-7 space-y-4" @submit.prevent="submit">
          <div>
            <label class="label">Nomor HP / WhatsApp</label
            ><input
              v-model="phone"
              class="field"
              placeholder="08xxxxxxxxxx"
              inputmode="tel"
              required
            />
          </div>
          <div>
            <label class="label">Password</label
            ><input
              v-model="password"
              class="field"
              type="password"
              placeholder="Masukkan password"
              required
            />
          </div>
          <p
            v-if="error"
            class="rounded-xl bg-rose-50 p-3 text-xs text-rose-600"
          >
            {{ error }}
          </p>
          <button class="btn-primary w-full" :disabled="loading">
            {{ loading ? "Memproses..." : "Masuk" }}
          </button>
        </form>
        <p class="mt-6 text-center text-sm text-slate-500">
          Belum punya akun?
          <RouterLink to="/register" class="font-bold text-brand-700"
            >Daftar sekarang</RouterLink
          >
        </p>
      </div>
      <p class="mt-6 text-center text-xs text-slate-400">© 2026 ZasainAja.id</p>
    </div>
  </div>
</template>
