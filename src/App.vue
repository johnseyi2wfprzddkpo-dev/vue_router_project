<template>
  <!--
    后台管理系统经典布局：
    ┌──────────┬──────────────────────┐
    │          │  顶部 Header         │
    │ 侧边栏   ├──────────────────────┤
    │ Sidebar  │                      │
    │          │  主内容区             │
    │          │  <router-view>       │
    │          │                      │
    └──────────┴──────────────────────┘
  -->
  <div class="app-layout">
    <!-- 左侧：侧边栏导航 -->
    <SidebarNav />

    <!-- 右侧：内容区域 -->
    <div class="app-main">
      <!-- 顶部 Header 栏 -->
      <header class="app-header">
        <div class="header-breadcrumb">
          在线教育平台后台管理系统
        </div>
        <div class="header-actions">
          <span class="header-user">👤 管理员</span>
        </div>
      </header>

      <!-- 主内容区：路由出口 -->
      <main class="app-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import SidebarNav from './components/SidebarNav.vue'
</script>

<style scoped>
/* ============================================================
   整体布局：flex 横向排列，侧边栏 + 右侧内容区
   ============================================================ */
.app-layout {
  display: flex;
  min-height: 100vh;
  background: #f0f2f5;
}

/* ===== 右侧内容区 ===== */
.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0; /* 防止 flex 子元素溢出 */
}

/* ===== 顶部 Header ===== */
.app-header {
  height: 50px;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  z-index: 10;
}
.header-breadcrumb {
  font-size: 14px;
  color: #666;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}
.header-user {
  font-size: 13px;
  color: #999;
  cursor: pointer;
}

/* ===== 主内容区 ===== */
.app-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background: #f0f2f5;
}
</style>
