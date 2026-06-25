<template>
  <div class="admin-page">
    <h2>⚙️ 系统设置</h2>
    <p class="page-desc">管理系统的角色权限、菜单、员工、用户及操作日志</p>
    <div class="placeholder-card">
      <!-- 系统设置子路由出口 -->
      <router-view />
    </div>
  </div>
</template>

<style scoped>
.admin-page { max-width: 1200px; }
.admin-page h2 { font-size: 22px; margin-bottom: 8px; color: #303133; }
.page-desc { color: #909399; margin-bottom: 24px; font-size: 14px; }
.placeholder-card {
  background: #fff; border-radius: 8px; padding: 40px;
  color: #999;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
</style>
