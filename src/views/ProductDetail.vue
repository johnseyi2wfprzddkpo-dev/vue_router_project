<template>
  <div class="product-detail">
    <h3>🔍 产品详情（子路由：/products/:id）</h3>

    <!--
      💡 知识点 7：动态路由参数
      route.params 可以拿到 URL 中 :id 部分的值
    -->
    <p>当前产品 ID：<strong>{{ route.params.id }}</strong></p>
    <p>当前完整路径：<code>{{ route.path }}</code></p>

    <div class="note">
      💡 试试修改浏览器地址栏的 /products/<strong>数字</strong>，看看 ID 变化
    </div>

    <!-- 返回列表 -->
    <router-link to="/products/list">← 返回产品列表</router-link>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

// useRoute() 获取当前路由信息（params, query, path, name 等）
const route = useRoute()
</script>

<style scoped>
.product-detail {
  padding: 10px;
}
.note {
  margin: 16px 0;
  padding: 12px;
  background: #fff3cd;
  border-radius: 6px;
  font-size: 14px;
}
code {
  background: #eee;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 13px;
}
</style>
