import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// ============================================================
// FontAwesome 图标库配置
// ============================================================
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faThLarge,          // 仪表盘/教务中心
  faBook,             // 课程管理
  faFileInvoice,     // 订单管理
  faUsers,            // 团队管理
  faBox,              // 商品管理
  faBuilding,         // 机构管理
  faCalendarAlt,      // 活动管理
  faCog,              // 基础管理/系统设置
  faUserShield,       // 角色权限
  faBars,             // 菜单管理
  faUserTie,          // 员工管理
  faUser,             // 用户管理
  faHistory,          // 操作日志
  faChevronDown,      // 展开箭头
  faBars as faBarsIcon, // 侧边栏切换按钮
} from '@fortawesome/free-solid-svg-icons'

// 将所有图标添加到库中（全局可用）
library.add(
  faThLarge, faBook, faFileInvoice, faUsers, faBox,
  faBuilding, faCalendarAlt, faCog, faUserShield,
  faBars, faUserTie, faUser, faHistory, faChevronDown,
  faBarsIcon
)

const app = createApp(App)
app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)  // 全局注册
app.mount('#app')
