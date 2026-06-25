<template>
  <div class="admin-page">
    <h2>📖 课程管理</h2>
    <p class="page-desc">管理平台所有课程：课程上架、下架、编辑、分类</p>
    <div class="placeholder-card">
      <p>课程管理功能模块 — 课程列表、课程分类、课程审核</p>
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
