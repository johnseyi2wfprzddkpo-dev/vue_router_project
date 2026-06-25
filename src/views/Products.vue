<template>
  <div class="page products">
    <h1>🛒 产品中心</h1>
    <p>这是一个 <strong>父级页面</strong>，下面的内容区域是子路由：</p>

    <!--
      💡 知识点 4：子路由的 <router-view>
      父组件里再放一个 <router-view>，子路由匹配到的组件就会渲染在这里
      这是嵌套路由的核心机制！
    -->
    <div class="child-area">
      <router-view />
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.products {
  padding: 40px;
}
.child-area {
  margin-top: 20px;
  padding: 20px;
  border: 2px dashed #4fc08d;
  border-radius: 8px;
  background: #f0faf5;
}
</style>
