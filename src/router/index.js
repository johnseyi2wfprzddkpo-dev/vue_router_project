import { createRouter, createWebHistory } from 'vue-router'

/**
 * 在线教育平台后台管理系统 — 路由配置
 *
 * 包含以下功能模块：
 *   教务中心 / 课程管理 / 订单管理 / 团队管理 / 商品管理
 *   / 机构管理 / 活动管理 / 基础管理 / 系统设置(含子路由)
 */

const routes = [
  // ============================================================
  // 根路径重定向到教务中心（Dashboard）
  // ============================================================
  {
    path: '/',
    redirect: '/dashboard',
  },

  // ============================================================
  // 原有的学习 demo 路由（保留以备参考）
  // ============================================================
  {
    path: '/home',
    name: 'home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/About.vue'),
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('../views/Products.vue'),
    redirect: '/products/list',
    children: [
      {
        path: 'list',
        name: 'product-list',
        component: () => import('../views/ProductList.vue'),
      },
      {
        path: ':id',
        name: 'product-detail',
        component: () => import('../views/ProductDetail.vue'),
      },
    ],
  },
  {
    path: '/user',
    name: 'user',
    component: () => import('../views/User.vue'),
    redirect: '/user/profile',
    children: [
      {
        path: 'profile',
        name: 'user-profile',
        component: () => import('../views/UserProfile.vue'),
      },
      {
        path: 'settings',
        name: 'user-settings',
        component: () => import('../views/UserSettings.vue'),
      },
    ],
  },

  // ============================================================
  // 后台管理系统新增路由
  // ============================================================

  // 教务中心（Dashboard 首页）
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('../views/admin/Dashboard.vue'),
  },

  // 课程管理
  {
    path: '/courses',
    name: 'courses',
    component: () => import('../views/admin/Courses.vue'),
  },

  // 订单管理
  {
    path: '/orders',
    name: 'orders',
    component: () => import('../views/admin/Orders.vue'),
  },

  // 团队管理
  {
    path: '/teams',
    name: 'teams',
    component: () => import('../views/admin/Teams.vue'),
  },

  // 商品管理
  {
    path: '/products-manage',
    name: 'products-manage',
    component: () => import('../views/admin/ProductsManage.vue'),
  },

  // 机构管理
  {
    path: '/organizations',
    name: 'organizations',
    component: () => import('../views/admin/Organizations.vue'),
  },

  // 活动管理
  {
    path: '/activities',
    name: 'activities',
    component: () => import('../views/admin/Activities.vue'),
  },

  // 基础管理
  {
    path: '/basics',
    name: 'basics',
    component: () => import('../views/admin/Basics.vue'),
  },

  // 系统设置（含子路由）
  {
    path: '/system',
    name: 'system',
    component: () => import('../views/admin/System.vue'),
    redirect: '/system/roles',
    children: [
      {
        path: 'roles',
        name: 'system-roles',
        component: () => import('../views/admin/system/Roles.vue'),
      },
      {
        path: 'menus',
        name: 'system-menus',
        component: () => import('../views/admin/system/Menus.vue'),
      },
      {
        path: 'staff',
        name: 'system-staff',
        component: () => import('../views/admin/system/Staff.vue'),
      },
      {
        path: 'users',
        name: 'system-users',
        component: () => import('../views/admin/system/Users.vue'),
      },
      {
        path: 'logs',
        name: 'system-logs',
        component: () => import('../views/admin/system/Logs.vue'),
      },
    ],
  },

  // ============================================================
  // 登录页（独立页面，不使用后台管理布局）
  // ============================================================
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
  },

  // ============================================================
  // 404 页面（兜底路由）
  // ============================================================
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
