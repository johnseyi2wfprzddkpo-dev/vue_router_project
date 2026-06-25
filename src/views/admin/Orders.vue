<template>
  <div class="admin-page">
    <h2>📋 订单管理</h2>
    <p class="page-desc">管理所有订单：查看、搜索、退款、导出</p>
    <div class="placeholder-card">
      <p>订单管理功能模块 — 订单列表、退款处理、订单统计</p>
    </div>
  </div>
</template>

<style scoped>
.admin-page { max-width: 1200px; }
.admin-page h2 { font-size: 22px; margin-bottom: 8px; color: #303133; }
.page-desc { color: #909399; margin-bottom: 24px; font-size: 14px; }
.placeholder-card {
  background: #fff; border-radius: 8px; padding: 40px;
  text-align: center; color: #999;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
</style>
