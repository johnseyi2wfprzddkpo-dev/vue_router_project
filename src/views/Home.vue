<template>
  <div class="page home">
    <h1>🏠 首页</h1>
    <p>欢迎来到 Vue3 路由导航教程！</p>
    <p>注意看顶部的导航栏，点击试试 👆</p>
  </div>
</template>

<script setup>
// 组件的名字会自动从文件名推断（Home）
// script setup 是 Vue3 的语法糖，不需要 return，所有顶层变量/导入自动暴露给模板
</script>

<style scoped>
.home {
  text-align: center;
  padding: 40px;
}
</style>
