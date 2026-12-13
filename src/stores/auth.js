import { reactive, computed } from "vue";
import { api, unwrap } from "../services/api";
const state = reactive({
  token: localStorage.getItem("za_customer_token") || "",
  user: JSON.parse(localStorage.getItem("za_customer_user") || "null"),
});
export const auth = {
  state,
  isLoggedIn: computed(() => !!state.token),
  async login(payload) {
    const r = unwrap(await api.login(payload));
    this.set(r);
  },
  async register(payload) {
    const r = unwrap(await api.register(payload));
    this.set(r);
  },
  set(r) {
    state.token = r.access_token || r.token || "demo-customer-token";
    state.user = r.user || state.user || { name: "Pelanggan" };
    localStorage.setItem("za_customer_token", state.token);
    localStorage.setItem("za_customer_user", JSON.stringify(state.user));
  },
  async logout() {
    try {
      await api.logout();
    } finally {
      state.token = "";
      state.user = null;
      localStorage.removeItem("za_customer_token");
      localStorage.removeItem("za_customer_user");
    }
  },
};
