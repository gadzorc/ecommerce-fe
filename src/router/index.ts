import { createRouter, createWebHistory } from "vue-router"
import Login from "@/pages/Login.vue"
import Dashboard from "@/pages/Dashboard/Dashboard.vue"
import ExamPage from "@/pages/Exam/ExamPage.vue"
import BlankPage from "@/pages/BlankPage.vue"
import ExamResultPage from "@/pages/Exam/ExamResultPage.vue"
import Products from "@/pages/products/products.vue"

const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: Login, meta: { layout: "auth", title: "Login – ecommerce" } },
  { path: "/dashboard", component: Dashboard , meta: { layout: "app", requiresAuth: true, title: "Dashboard – ecommerce" } },
  { path: "/exam/:id", component: ExamPage , meta: { layout: "auth", requiresAuth: true, title: "Exam – ecommerce" } },
  { path: "/exam-results", component: ExamResultPage , meta: { layout: "auth", requiresAuth: true, title: "Blank – ecommerce" } },
  { path: "/blank", component: BlankPage , meta: { layout: "app", requiresAuth: true, title: "Blank – ecommerce" } },
   { path: "/products", component: Products , meta: { layout: "app", requiresAuth: true, title: "Products – ecommerce" } },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

// router.beforeEach((to, from, next) => {
//   const isLoggedIn = !!localStorage.getItem("token")
  
//   if (to.meta.requiresAuth && !isLoggedIn) {
//     next("/login")
//   } else {
//     next()
//   }
// })

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title as string
  } else {
    document.title = "template"
  }
})
