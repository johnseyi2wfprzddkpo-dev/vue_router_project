<template>
  <div class="product-list">
    <h3>📋 产品列表（子路由：/products/list）</h3>
    <ul>
      <li v-for="item in products" :key="item.id">
        <span>{{ item.name }} — ¥{{ item.price }}</span>
        <!--
          💡 知识点 5：router-link 配合动态路由参数
          用模板字符串或对象写法传递参数
        -->
        <router-link :to="`/products/${item.id}`">查看详情</router-link>
      </li>
    </ul>

    <!--
      💡 知识点 6：编程式导航（用 JS 跳转）
      不通过点击链接，而是通过代码来控制跳转
    -->
    <button @click="goToUser">编程式导航：跳转到用户中心</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const products = [
  { id: 1, name: 'Vue3 实战指南', price: 59 },
  { id: 2, name: 'Vite 从入门到精通', price: 49 },
  { id: 3, name: 'TypeScript 高级编程', price: 79 },
]

// 编程式导航：在 JS 中控制跳转
function goToUser() {
  // router.push() 和 router-link 的 to 属性用法完全一致
  router.push('/user')
  // 也可以写成命名路由：
  // router.push({ name: 'user-profile' })
}
</script>

<style scoped>
.product-list {
  padding: 10px;
}
.product-list ul {
  list-style: none;
  padding: 0;
}
.product-list li {
  padding: 12px;
  margin: 8px 0;
  background: white;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
button {
  margin-top: 16px;
  padding: 8px 16px;
  background: #4fc08d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: #3aa876;
}
</style>
