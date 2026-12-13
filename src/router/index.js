import { createRouter, createWebHashHistory, createWebHistory } from "vue-router";
import { auth } from "../stores/auth";
import AppShell from "../layouts/AppShell.vue";
import LoginPage from "../pages/auth/LoginPage.vue";
import RegisterPage from "../pages/auth/RegisterPage.vue";
import DashboardPage from "../pages/DashboardPage.vue";
import SearchPage from "../pages/providers/SearchPage.vue";
import PortfolioPage from "../pages/providers/PortfolioPage.vue";
import ChatListPage from "../pages/chat/ChatListPage.vue";
import ChatPage from "../pages/chat/ChatPage.vue";
import TasksPage from "../pages/tasks/TasksPage.vue";
import TaskDetailPage from "../pages/tasks/TaskDetailPage.vue";
import ConfirmTaskPage from "../pages/tasks/ConfirmTaskPage.vue";
import CancelTaskPage from "../pages/tasks/CancelTaskPage.vue";
import ProfilePage from "../pages/profile/ProfilePage.vue";
import ReviewsPage from "../pages/ReviewsPage.vue";
import NotificationsPage from "../pages/notifications/NotificationsPage.vue";
const routes = [
  { path: "/login", component: LoginPage, meta: { guest: true } },
  { path: "/register", component: RegisterPage, meta: { guest: true } },
  {
    path: "/",
    component: AppShell,
    meta: { auth: true },
    children: [
      { path: "", component: DashboardPage },
      { path: "search/:serviceId", component: SearchPage },
      { path: "partners/:partnerId/portfolios", component: PortfolioPage },
      { path: "chats", component: ChatListPage },
      { path: "tasks", component: TasksPage },
      { path: "tasks/:id", component: TaskDetailPage },
      { path: "tasks/:id/confirmation", component: ConfirmTaskPage },
      { path: "tasks/:id/cancel", component: CancelTaskPage },
      { path: "profile", component: ProfilePage },
      { path: "reviews", component: ReviewsPage },
      {
        path: "notifications",
        component: NotificationsPage,
        meta: { title: "Notifikasi" },
      },
    ],
  },
  { path: "/chats/:id", component: ChatPage },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];
const router = createRouter({
  // history: createWebHistory(import.meta.env.BASE_URL),
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});
router.beforeEach((to) => {
  if (to.meta.auth && !auth.isLoggedIn.value) return "/login";
  if (to.meta.guest && auth.isLoggedIn.value) return "/";
});
export default router;
