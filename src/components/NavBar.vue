<template>
  <nav class="navbar">
    <div class="nav-brand">Vue3 Router Demo</div>

    <div class="nav-links">
      <!--
        💡 知识点 9：<router-link>
        - to 属性指定目标路径
        - 点击不会刷新页面（SPA 的核心体验）
        - 激活时会自动添加 .router-link-active 和 .router-link-exact-active 两个 class
        - 可以用 active-class 自定义激活样式类名
        - 本质上渲染成 <a> 标签
      -->
      <router-link to="/">首页</router-link>
      <router-link to="/about">关于</router-link>
      <router-link to="/products">产品中心</router-link>
      <router-link to="/user">用户中心</router-link>
    </div>
  </nav>
</template>

<script setup>
// NavBar 是纯展示组件，只需要模板和样式
// 无需任何逻辑，router-link 已处理好一切
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 56px;
  background: #2c3e50;
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.nav-brand {
  font-size: 18px;
  font-weight: bold;
}

.nav-links {
  display: flex;
  gap: 8px;
}

.nav-links a {
  color: #ccc;
  text-decoration: none;
  padding: 6px 16px;
  border-radius: 4px;
  transition: all 0.2s;
}

.nav-links a:hover {
  color: white;
  background: rgba(255, 255, 255, 0.1);
}

/* ============================================================
   💡 知识点 10：router-link 的自动激活样式
   当浏览器 URL 和 router-link 的 to 匹配时，
   Vue Router 自动添加这两个 class：
   - .router-link-active     → 模糊匹配（当前路由以 to 的值开头）
   - .router-link-exact-active → 精确匹配（当前路由 === to 的值）
   你只需写好样式，Vue 自动帮你加/删 class！
   ============================================================ */
.nav-links a.router-link-active {
  color: #4fc08d;
  font-weight: bold;
  background: rgba(79, 192, 141, 0.15);
}
</style>
