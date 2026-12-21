import axios from "axios";
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== "false";
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api/v1",
  timeout: 20000,
  headers: { Accept: "application/json" },
});
http.interceptors.request.use((c) => {
  const t = localStorage.getItem("za_customer_token");
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});
const demo = {
  user: {
    name: "Nadia Putri",
    phone: "081234567890",
    address: "Medan, Sumatera Utara",
  },
  categories: [
    {
      id: 1,
      name: "Konstruksi",
      icon: "Hammer",
      color: "bg-orange-50 text-orange-600",
    },
    {
      id: 2,
      name: "Desain & Kreatif",
      icon: "Palette",
      color: "bg-purple-50 text-purple-600",
    },
    {
      id: 3,
      name: "Teknologi",
      icon: "Monitor",
      color: "bg-blue-50 text-blue-600",
    },
    {
      id: 4,
      name: "Kebersihan",
      icon: "Sparkles",
      color: "bg-cyan-50 text-cyan-700",
    },
    { id: 5, name: "Otomotif", icon: "Car", color: "bg-rose-50 text-rose-600" },
    {
      id: 6,
      name: "Pendidikan",
      icon: "GraduationCap",
      color: "bg-amber-50 text-amber-700",
    },
    {
      id: 7,
      name: "Fotografi",
      icon: "Camera",
      color: "bg-pink-50 text-pink-600",
    },
    {
      id: 8,
      name: "Lainnya",
      icon: "Wrench",
      color: "bg-slate-100 text-slate-600",
    },
  ],
  partners: [
    {
      id: 11,
      name: "Berkah Renovasi Medan",
      service_name: "Renovasi Rumah",
      service_id: 1,
      rating: 4.9,
      reviews: 38,
      distance: 1.2,
      price: "Mulai Rp250.000",
      address: "Medan Johor",
      description:
        "Jasa renovasi dan perbaikan rumah dengan tenaga berpengalaman.",
      avatar: "BR",
      verified: true,
    },
    {
      id: 12,
      name: "Cipta Bangun Mandiri",
      service_name: "Renovasi Rumah",
      service_id: 1,
      rating: 4.8,
      reviews: 24,
      distance: 2.4,
      price: "Mulai Rp200.000",
      address: "Medan Selayang",
      description: "Spesialis renovasi rumah, dapur, dan kamar mandi.",
      avatar: "CB",
      verified: true,
    },
    {
      id: 13,
      name: "Karya Teknik Jaya",
      service_name: "Renovasi Rumah",
      service_id: 1,
      rating: 4.7,
      reviews: 19,
      distance: 4.1,
      price: "Mulai Rp175.000",
      address: "Medan Baru",
      description: "Perbaikan rumah dan pemasangan keramik.",
      avatar: "KT",
      verified: false,
    },
    {
      id: 21,
      name: "Pixel Kreatif Studio",
      service_name: "Desain Logo",
      service_id: 2,
      rating: 5,
      reviews: 42,
      distance: 1.8,
      price: "Mulai Rp150.000",
      address: "Medan Kota",
      description: "Branding, desain logo, dan kebutuhan visual bisnis.",
      avatar: "PK",
      verified: true,
    },
    {
      id: 31,
      name: "Solusi Digital Nusantara",
      service_name: "Pembuatan Website",
      service_id: 3,
      rating: 4.9,
      reviews: 31,
      distance: 2.1,
      price: "Mulai Rp1.500.000",
      address: "Medan Barat",
      description: "Website company profile dan aplikasi bisnis.",
      avatar: "SD",
      verified: true,
    },
    {
      id: 41,
      name: "Bersih Kilat",
      service_name: "Jasa Kebersihan",
      service_id: 4,
      rating: 4.8,
      reviews: 17,
      distance: 1.5,
      price: "Mulai Rp100.000",
      address: "Medan Polonia",
      description: "Layanan kebersihan rumah dan kantor.",
      avatar: "BK",
      verified: true,
    },
  ],
  portfolios: [
    {
      id: 1,
      partner_id: 11,
      service_id: 1,
      title: "Renovasi Kamar Mandi Minimalis",
      description: "Renovasi kamar mandi dengan material berkualitas.",
      image_url:
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=900",
      created_at: "2026-11-20",
    },
    {
      id: 2,
      partner_id: 11,
      service_id: 1,
      title: "Dapur Modern",
      description: "Pembuatan dapur minimalis modern.",
      image_url:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
      created_at: "2026-11-10",
    },
    {
      id: 3,
      partner_id: 12,
      service_id: 1,
      title: "Ruang Keluarga",
      description: "Renovasi ruang keluarga.",
      image_url:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      created_at: "2026-10-15",
    },
    {
      id: 4,
      partner_id: 21,
      service_id: 2,
      title: "Identitas Brand Kopi",
      description: "Desain identitas visual brand.",
      image_url:
        "https://images.unsplash.com/photo-1634942536790-253a5e3e9c5e?w=900",
      created_at: "2026-11-22",
    },
    {
      id: 5,
      partner_id: 31,
      service_id: 3,
      title: "Website Company Profile",
      description: "Website responsif untuk perusahaan.",
      image_url:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
      created_at: "2026-11-18",
    },
  ],
  conversations: [
    {
      id: 125,
      partner_id: 11,
      partner_name: "Berkah Renovasi Medan",
      last_message: "Baik, saya bisa datang untuk survei.",
      time: "10:32",
      unread_count: 1,
    },
    {
      id: 126,
      partner_id: 21,
      partner_name: "Pixel Kreatif Studio",
      last_message: "Referensi desainnya sudah saya terima.",
      time: "Kemarin",
      unread_count: 0,
    },
  ],
  messages: [
    {
      id: 1,
      sender: "customer",
      text: "Halo, saya ingin konsultasi mengenai layanan ini.",
      time: "10:20",
    },
    {
      id: 2,
      sender: "partner",
      text: "Halo! Tentu, dengan senang hati. Apa yang bisa kami bantu?",
      time: "10:25",
    },
    {
      id: 3,
      sender: "customer",
      text: "Baik, saya bisa datang untuk survei?",
      time: "10:32",
    },
  ],
  tasks: [
    {
      id: 501,
      title: "Renovasi kamar mandi",
      partner_name: "Berkah Renovasi Medan",
      price: 3500000,
      status: "IN_PROGRESS",
      scheduled_at: "2026-12-14",
      expected_completion_at: "2026-12-20",
      description:
        "Renovasi kamar mandi ukuran 2 x 3 meter, termasuk pemasangan keramik dan sanitasi.",
      address: "Jl. Karya Jaya, Medan Johor",
      created_at: "2026-12-10",
    },
    {
      id: 502,
      title: "Desain logo usaha",
      partner_name: "Pixel Kreatif Studio",
      price: 750000,
      status: "COMPLETED",
      scheduled_at: "2026-11-20",
      expected_completion_at: "2026-11-25",
      description: "Desain logo dan identitas visual usaha.",
      address: "Medan Kota",
      created_at: "2026-11-18",
    },
    {
      id: 503,
      title: "Pembuatan website company profile",
      partner_name: "Solusi Digital Nusantara",
      price: 4500000,
      status: "PENDING_CUSTOMER",
      scheduled_at: "2026-12-22",
      expected_completion_at: "2026-12-30",
      description: "Pembuatan website company profile responsif.",
      address: "Medan Barat",
      created_at: "2026-12-11",
    },
  ],
  reviews: [
    {
      id: 1,
      task_title: "Desain logo usaha",
      partner_name: "Pixel Kreatif Studio",
      rating: 5,
      comment: "Hasil desain sangat bagus dan komunikatif.",
      created_at: "2026-11-26",
    },
  ],
};
const clone = (v) => JSON.parse(JSON.stringify(v)),
  wait = () => new Promise((r) => setTimeout(r, 160));
let next = 800;
async function req(method, url, data) {
  if (!DEMO_MODE) return (await http.request({ method, url, data })).data;
  await wait();
  const path = url.split("?")[0];
  if (method === "POST" && path === "/register") {
    demo.user = { name: data.name, phone: data.phone, address: data.address };
    return {
      data: { access_token: "demo-customer-token", user: clone(demo.user) },
    };
  }
  if (method === "POST" && path === "/login") {
    if (!data.phone || !data.password)
      throw Error("Nomor HP dan password wajib diisi.");
    return {
      data: { access_token: "demo-customer-token", user: clone(demo.user) },
    };
  }
  if (path === "/me") return { data: clone(demo.user) };
  if (path === "/logout") return { data: { success: true } };
  if (path === "/categories") return { data: clone(demo.categories) };
  if (path === "/customer/dashboard")
    return {
      data: {
        active_tasks: demo.tasks.filter((t) =>
          ["ACCEPTED", "IN_PROGRESS"].includes(t.status),
        ).length,
        completed_tasks: demo.tasks.filter((t) => t.status === "COMPLETED")
          .length,
      },
    };
  if (path === "/partners" && method === "GET") {
    const id = new URLSearchParams(url.split("?")[1] || "").get("service_id");
    return {
      data: clone(demo.partners.filter((p) => !id || p.service_id == id)),
    };
  }
  if (path.match(/^\/partners\/\d+\/portfolios$/)) {
    const [, id] = path.match(/^\/partners\/(\d+)\/portfolios$/);
    return { data: clone(demo.portfolios.filter((p) => p.partner_id == id)) };
  }
  if (path === "/conversations" && method === "GET")
    return { data: clone(demo.conversations) };
  if (path.match(/^\/conversations\/\d+$/) && method === "GET")
    return {
      data: {
        conversation: clone(
          demo.conversations.find((c) => c.id == path.split("/")[2]),
        ),
        messages: clone(demo.messages),
      },
    };
  if (path.match(/^\/conversations\/\d+$/) && method === "POST") {
    demo.messages.push({
      id: ++next,
      sender: "customer",
      text: data instanceof FormData ? data.get("message") : data.message,
      time: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    return { data: { success: true } };
  }
  if (path === "/tasks" && method === "GET") return { data: clone(demo.tasks) };
  if (path.match(/^\/tasks\/\d+$/) && method === "GET")
    return { data: clone(demo.tasks.find((t) => t.id == path.split("/")[2])) };
  if (path.match(/^\/tasks\/\d+\/confirmation$/) && method === "PATCH") {
    const t = demo.tasks.find((t) => t.id == path.split("/")[2]);
    if (t) t.status = "COMPLETED";
    demo.reviews.unshift({
      id: ++next,
      task_title: t?.title,
      partner_name: t?.partner_name,
      rating: Number(data.get?.("rating") || data.rating || 5),
      comment: data.get?.("review") || data.review || "",
      created_at: new Date().toISOString().slice(0, 10),
    });
    return { data: { success: true } };
  }
  if (path.match(/^\/tasks\/\d+\/cancel$/) && method === "PATCH") {
    const t = demo.tasks.find((t) => t.id == path.split("/")[2]);
    if (t) t.status = "CANCELLED";
    return { data: { success: true } };
  }
  if (path === "/reviews") return { data: clone(demo.reviews) };
  if (path === "/customer/profile" && method === "GET")
    return { data: clone(demo.user) };
  if (path === "/customer/profile" && method === "PUT") {
    demo.user = { ...demo.user, ...data };
    return { data: clone(demo.user) };
  }
  return { data: [] };
}
export const api = {
  register: (d) => req("POST", "/register", d),
  login: (d) => req("POST", "/login", d),
  updateFcmToken: (d) => req("POST", "/register-fcm-token", d),
  logout: () => req("POST", "/logout"),
  me: () => req("GET", "/me"),
  categories: () => req("GET", "/categories"),
  dashboard: () => req("GET", "/customer/dashboard"),
  partners: (id, lat=0, lng=0) => req("GET", `/partners?service_id=${id}&lat=${lat}&lng=${lng}`),
  portfolios: (id, sid, lat=0, lng=0) => req("GET", `/partners/${id}/portfolios?service_id=${sid}&lat=${lat}&lng=${lng}`),
  conversations: () => req("GET", "/conversations"),
  conversation: (id) => req("GET", `/conversations/${id}`),
  sendMessage: (id, d) => req("POST", `/conversations/${id}`, d),
  tasks: () => req("GET", "/tasks"),
  task: (id) => req("GET", `/tasks/${id}`),
  confirmationTask: (id, d) => req("PATCH", `/tasks/${id}/confirmation`, d),
  confirmTask: (id, d) => req("POST", `/tasks/${id}/complete`, d),
  cancelTask: (id, d) => req("POST", `/tasks/${id}/cancel`, d),
  reviews: () => req("GET", "/reviews"),
  notifications: () => req("GET", "/notifications"),
  profile: () => req("GET", "/customer/profile"),
  updateProfile: (d) => req("PUT", "/customer/profile", d),
  createConversation: (d) => req("POST", "/conversations", d),
};
export const unwrap = (r) => r?.data ?? r;
export function errorMessage(e) {
  return (
    e?.response?.data?.message ||
    e?.message ||
    "Terjadi kesalahan. Silakan coba lagi."
  );
}
