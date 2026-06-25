<template>
  <div class="login-wrapper">
    <div class="login-card">
      <!-- 标题区 -->
      <div class="login-header">
        <h1>📚 在线教育平台</h1>
        <p>后台管理系统</p>
      </div>

      <!-- 表单区 -->
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-item">
          <label for="username">用户名</label>
          <input
            id="username"
            v-model.trim="form.username"
            type="text"
            placeholder="请输入用户名"
            autocomplete="username"
          />
        </div>

        <div class="form-item">
          <label for="password">密码</label>
          <input
            id="password"
            v-model.trim="form.password"
            type="password"
            placeholder="请输入密码"
            autocomplete="current-password"
          />
        </div>

        <div class="form-extra">
          <label class="remember-me">
            <input type="checkbox" v-model="form.remember" />
            <span>记住我</span>
          </label>
          <a href="#" class="forgot-link">忘记密码？</a>
        </div>

        <button type="submit" class="login-btn" :disabled="loading">
          {{ loading ? '登录中...' : '登 录' }}
        </button>
      </form>

      <!-- 错误提示 -->
      <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

      <!-- 底部 -->
      <div class="login-footer">
        <span>还没有账号？</span>
        <a href="#">立即注册</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  username: '',
  password: '',
  remember: false,
})

const loading = ref(false)
const errorMsg = ref('')

function handleLogin() {
  // 清除旧错误
  errorMsg.value = ''

  // 前端校验
  if (!form.username) {
    errorMsg.value = '请输入用户名'
    return
  }
  if (!form.password) {
    errorMsg.value = '请输入密码'
    return
  }
  if (form.password.length < 6) {
    errorMsg.value = '密码长度不能少于 6 位'
    return
  }

  // 模拟登录请求
  loading.value = true
  setTimeout(() => {
    loading.value = false

    // 演示账号: admin / admin123
    if (form.username === 'admin' && form.password === 'admin123') {
      // 登录成功后跳转到控制台
      router.push('/dashboard')
    } else {
      errorMsg.value = '用户名或密码错误'
    }
  }, 800)
}
</script>

<style scoped>
/* ===== 全屏居中布局 ===== */
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* ===== 登录卡片 ===== */
.login-card {
  width: 400px;
  background: #fff;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

/* ===== 标题区 ===== */
.login-header {
  text-align: center;
  margin-bottom: 32px;
}
.login-header h1 {
  font-size: 24px;
  color: #303133;
  margin-bottom: 6px;
}
.login-header p {
  font-size: 14px;
  color: #909399;
}

/* ===== 表单项 ===== */
.form-item {
  margin-bottom: 20px;
}
.form-item label {
  display: block;
  font-size: 14px;
  color: #606266;
  margin-bottom: 6px;
  font-weight: 500;
}
.form-item input[type="text"],
.form-item input[type="password"] {
  width: 100%;
  height: 42px;
  padding: 0 14px;
  border: 1px solid #dcdfe6;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}
.form-item input:focus {
  border-color: #667eea;
}

/* ===== 额外选项行 ===== */
.form-extra {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  font-size: 13px;
  color: #909399;
}
.remember-me {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
.forgot-link {
  color: #667eea;
  text-decoration: none;
}
.forgot-link:hover {
  text-decoration: underline;
}

/* ===== 登录按钮 ===== */
.login-btn {
  width: 100%;
  height: 44px;
  border: none;
  border-radius: 6px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;
}
.login-btn:hover {
  opacity: 0.9;
}
.login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ===== 错误提示 ===== */
.error-msg {
  margin-top: 16px;
  padding: 10px 14px;
  background: #fef0f0;
  border: 1px solid #fde2e2;
  border-radius: 6px;
  color: #f56c6c;
  font-size: 13px;
  text-align: center;
}

/* ===== 底部链接 ===== */
.login-footer {
  margin-top: 24px;
  text-align: center;
  font-size: 13px;
  color: #909399;
}
.login-footer a {
  color: #667eea;
  text-decoration: none;
  margin-left: 4px;
}
.login-footer a:hover {
  text-decoration: underline;
}
</style>
