<template>
  <div class="user">
    <h1>👤 用户中心</h1>
    <p>这也是一个<strong>嵌套路由</strong>的父级页面</p>

    <!--
      💡 知识点 8：子路由的导航（局部导航）
      在父组件内部切换子页面
    -->
    <div class="sub-nav">
      <router-link to="/user/profile">个人资料</router-link>
      <router-link to="/user/settings">账号设置</router-link>
    </div>

    <!-- 子路由的出口 -->
    <div class="child-area">
      <router-view />
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.user {
  padding: 40px;
}
.sub-nav {
  margin: 16px 0;
  display: flex;
  gap: 12px;
}
.sub-nav a {
  padding: 6px 16px;
  background: #e8e8e8;
  border-radius: 4px;
  text-decoration: none;
  color: #333;
  transition: background 0.2s;
}
.sub-nav a.router-link-active {
  background: #4fc08d;
  color: white;
}
.child-area {
  padding: 20px;
  border: 2px dashed #4fc08d;
  border-radius: 8px;
  background: #f0faf5;
}
</style>
