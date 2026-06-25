<template>
  <div class="not-found">
    <h1>404</h1>
    <p>抱歉，您访问的页面不存在</p>
    <router-link to="/dashboard">返回首页</router-link>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #999;
}
.not-found h1 {
  font-size: 72px;
  color: #dcdfe6;
  margin-bottom: 16px;
}
.not-found a {
  margin-top: 20px;
  color: #409eff;
  font-size: 14px;
}
</style>
