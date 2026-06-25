<template>
  <!--
    侧边栏导航组件
    实现功能：
    1. 深色侧边栏（经典后台风格）
    2. 多级菜单展开/折叠
    3. 图标 + 文本 菜单项
    4. 高亮当前选中菜单
    5. 平滑过渡动画
    6. 可收缩为仅图标模式
  -->
  <aside :class="['sidebar', { collapsed }]">
    <!-- ===== Logo 区域 ===== -->
    <div class="sidebar-logo">
      <div class="logo-icon">📚</div>
      <span v-show="!collapsed" class="logo-text">教育管理平台</span>
    </div>

    <!-- ===== 菜单列表 ===== -->
    <nav class="sidebar-nav">
      <ul class="menu-list">
        <!--
          遍历菜单数据，渲染菜单项
          menuList 在 <script setup> 中定义
        -->
        <li
          v-for="item in menuList"
          :key="item.path"
          class="menu-item"
        >
          <!-- ===== 有子菜单的项 ===== -->
          <template v-if="item.children">
            <div
              class="menu-link"
              :class="{ active: isParentActive(item) }"
              @click="toggleSubMenu(item)"
            >
              <span class="menu-icon">
                <font-awesome-icon :icon="item.icon" />
              </span>
              <span v-show="!collapsed" class="menu-text">{{ item.label }}</span>
              <span v-show="!collapsed" class="menu-arrow" :class="{ rotated: item.expanded }">
                <font-awesome-icon icon="chevron-down" />
              </span>
            </div>
            <!-- 子菜单（带过渡动画） -->
            <transition name="slide-fade">
              <ul v-show="item.expanded && !collapsed" class="submenu-list">
                <li
                  v-for="child in item.children"
                  :key="child.path"
                  class="submenu-item"
                >
                  <router-link
                    :to="child.path"
                    class="submenu-link"
                    :class="{ active: isActiveRoute(child.path) }"
                  >
                    <span class="submenu-dot"></span>
                    <span class="menu-icon sub-icon">
                      <font-awesome-icon :icon="child.icon" />
                    </span>
                    <span class="menu-text">{{ child.label }}</span>
                  </router-link>
                </li>
              </ul>
            </transition>
          </template>

          <!-- ===== 无子菜单的项（直接跳转） ===== -->
          <template v-else>
            <router-link
              :to="item.path"
              class="menu-link"
              :class="{ active: isActiveRoute(item.path) }"
            >
              <span class="menu-icon">
                <font-awesome-icon :icon="item.icon" />
              </span>
              <span v-show="!collapsed" class="menu-text">{{ item.label }}</span>
            </router-link>
          </template>
        </li>
      </ul>
    </nav>

    <!-- ===== 底部折叠按钮 ===== -->
    <div class="sidebar-toggle" @click="toggleCollapse">
      <font-awesome-icon icon="bars" />
      <span v-show="!collapsed" class="toggle-text">收起菜单</span>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// ============================================================
// 侧边栏折叠状态
// ============================================================
const collapsed = ref(false)
function toggleCollapse() {
  collapsed.value = !collapsed.value
}

// ============================================================
// 菜单数据定义
// 对应原型中的菜单结构：
//   教务中心 / 课程管理 / 订单管理 / 团队管理 / 商品管理
//   / 机构管理 / 活动管理 / 基础管理 / 系统设置(含子菜单)
// ============================================================
const menuList = ref([
  {
    label: '教务中心',
    path: '/dashboard',
    icon: 'th-large',
    children: null,
  },
  {
    label: '课程管理',
    path: '/courses',
    icon: 'book',
    children: null,
  },
  {
    label: '订单管理',
    path: '/orders',
    icon: 'file-invoice',
    children: null,
  },
  {
    label: '团队管理',
    path: '/teams',
    icon: 'users',
    children: null,
  },
  {
    label: '商品管理',
    path: '/products-manage',
    icon: 'box',
    children: null,
  },
  {
    label: '机构管理',
    path: '/organizations',
    icon: 'building',
    children: null,
  },
  {
    label: '活动管理',
    path: '/activities',
    icon: 'calendar-alt',
    children: null,
  },
  {
    label: '基础管理',
    path: '/basics',
    icon: 'cog',
    children: null,
  },
  {
    label: '系统设置',
    path: '/system',
    icon: 'cog',
    expanded: false,  // 初始折叠状态
    children: [
      { label: '角色权限', path: '/system/roles', icon: 'user-shield' },
      { label: '菜单管理', path: '/system/menus', icon: 'bars' },
      { label: '员工管理', path: '/system/staff', icon: 'user-tie' },
      { label: '用户管理', path: '/system/users', icon: 'user' },
      { label: '操作日志', path: '/system/logs', icon: 'history' },
    ],
  },
])

// ============================================================
// 交互逻辑
// ============================================================

// 切换子菜单展开/折叠
function toggleSubMenu(item) {
  item.expanded = !item.expanded
}

// 判断当前路由是否匹配（用于高亮）
function isActiveRoute(path) {
  return route.path === path || route.path.startsWith(path + '/')
}

// 判断有子菜单的父项是否应该高亮（其任一子路由被匹配时）
function isParentActive(item) {
  if (!item.children) return false
  return item.children.some(child => isActiveRoute(child.path))
}
</script>

<style scoped>
/* ============================================================
   侧边栏整体样式
   经典深色风格，参考 AxureUX 后台框架
   ============================================================ */

.sidebar {
  /* 固定宽度 220px，折叠后约 64px */
  width: 220px;
  min-width: 220px;
  height: 100vh;
  background: #1e2a36;           /* 深蓝灰色背景 */
  color: #a8b4c2;                /* 默认文字颜色（偏灰） */
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease, min-width 0.3s ease;
  overflow: hidden;
  position: sticky;
  top: 0;
  left: 0;
  z-index: 100;
}

/* 折叠状态 */
.sidebar.collapsed {
  width: 64px;
  min-width: 64px;
}

/* ===== Logo 区域 ===== */
.sidebar-logo {
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  gap: 10px;
  white-space: nowrap;
  overflow: hidden;
}
.logo-icon {
  font-size: 22px;
  flex-shrink: 0;
}
.logo-text {
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 1px;
}

/* ===== 菜单区域 ===== */
.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 0;
}

/* 自定义滚动条 */
.sidebar-nav::-webkit-scrollbar {
  width: 4px;
}
.sidebar-nav::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
}

.menu-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* ===== 菜单项通用 ===== */
.menu-link {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 18px;
  color: #a8b4c2;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  overflow: hidden;
  border-left: 3px solid transparent;
}

/* Hover 效果 */
.menu-link:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #e0e6ed;
}

/* 选中状态：左侧蓝色高亮条 + 背景色 + 文字变亮 */
.menu-link.active {
  background: rgba(64, 158, 255, 0.12);
  color: #ffffff;
  border-left-color: #409eff;
}

/* ===== 图标 ===== */
.menu-icon {
  width: 20px;
  font-size: 15px;
  flex-shrink: 0;
  text-align: center;
  margin-right: 10px;
  display: flex;
  justify-content: center;
}

/* 折叠状态下图标居中 */
.sidebar.collapsed .menu-icon {
  margin-right: 0;
}

/* ===== 菜单文字 ===== */
.menu-text {
  flex: 1;
  font-size: 14px;
}

/* ===== 展开箭头 ===== */
.menu-arrow {
  font-size: 10px;
  transition: transform 0.3s ease;
  flex-shrink: 0;
  margin-left: auto;
}
.menu-arrow.rotated {
  transform: rotate(180deg);
}

/* ===== 子菜单 ===== */
.submenu-list {
  list-style: none;
  padding: 0;
  margin: 0;
  background: rgba(0, 0, 0, 0.18);  /* 比主菜单稍暗 */
  overflow: hidden;
}

.submenu-link {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 18px 0 44px;   /* 左侧多缩进，形成层级感 */
  color: #8d9aaa;
  text-decoration: none;
  font-size: 13px;
  transition: all 0.2s ease;
  white-space: nowrap;
  border-left: 3px solid transparent;
}

.submenu-link:hover {
  background: rgba(255, 255, 255, 0.04);
  color: #c0c9d4;
}

.submenu-link.active {
  background: rgba(64, 158, 255, 0.1);
  color: #ffffff;
  border-left-color: #409eff;
}

/* 子菜单小圆点 */
.submenu-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #5a6b7d;
  margin-right: 8px;
  flex-shrink: 0;
  transition: background 0.2s;
}

.submenu-link.active .submenu-dot {
  background: #409eff;
}

/* 子菜单图标 */
.sub-icon {
  font-size: 12px;
  width: 16px;
  margin-right: 6px;
}

/* ===== 折叠/展开过渡动画 ===== */
.slide-fade-enter-active {
  transition: all 0.3s ease;
}
.slide-fade-leave-active {
  transition: all 0.2s ease;
}
.slide-fade-enter-from {
  opacity: 0;
  max-height: 0;
}
.slide-fade-enter-to {
  opacity: 1;
  max-height: 300px;
}
.slide-fade-leave-from {
  opacity: 1;
  max-height: 300px;
}
.slide-fade-leave-to {
  opacity: 0;
  max-height: 0;
}

/* ===== 底部折叠按钮 ===== */
.sidebar-toggle {
  height: 48px;
  display: flex;
  align-items: center;
  padding: 0 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
  color: #7a8a9e;
  font-size: 14px;
  transition: all 0.2s ease;
  gap: 10px;
  white-space: nowrap;
  overflow: hidden;
}
.sidebar-toggle:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #c0c9d4;
}
.toggle-text {
  font-size: 13px;
}
</style>
