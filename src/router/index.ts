import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    // ===== AUTH =====
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      component: () => import('@/layouts/AuthLayout.vue'),
      children: [
        {
          path: '',
          name: 'login',
          component: () => import('@/pages/auth/LoginPage.vue'),
          meta: { guest: true },
        },
      ],
    },
    {
      path: '/register',
      component: () => import('@/layouts/AuthLayout.vue'),
      children: [
        {
          path: '',
          name: 'register',
          component: () => import('@/pages/auth/RegisterPage.vue'),
          meta: { guest: true },
        },
      ],
    },

    // ===== ADMIN =====
    {
      path: '/admin',
      component: () => import('@/layouts/AdminLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/pages/admin/DashboardPage.vue'),
        },
        {
          path: 'appointments',
          name: 'appointments',
          component: () => import('@/pages/admin/AppointmentsPage.vue'),
        },
        {
          path: 'history',
          name: 'history',
          component: () => import('@/pages/admin/HistoryPage.vue'),
        },
        {
          path: 'services',
          name: 'services',
          component: () => import('@/pages/admin/ServicesPage.vue'),
        },
        {
          path: 'manual-booking',
          name: 'manual-booking',
          component: () => import('@/pages/admin/ManualBookingPage.vue'),
        },
        {
          path: 'settings',
          name: 'settings',
          component: () => import('@/pages/admin/SettingsPage.vue'),
        },
      ],
    },

    // ===== CLIENT BOOKING =====
    {
      path: '/b/:id',
      component: () => import('@/layouts/ClientLayout.vue'),
      children: [
        {
          path: '',
          name: 'booking',
          component: () => import('@/pages/client/BookingPage.vue'),
        },
      ],
    },

    // ===== 404 =====
    {
      path: '/:pathMatch(.*)*',
      redirect: '/login',
    },
  ],
})

// Navigation Guard
router.beforeEach((to, _from, next) => {
  const isDev = true

  if (isDev) {
    next()
    return
  }
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const token = localStorage.getItem('token')

  if (requiresAuth && !token) {
    next({ path: '/auth/login' })
  } else if (to.path.startsWith('/auth') && token) {
    next({ path: '/admin' })
  } else {
    next()
  }
})

export default router
