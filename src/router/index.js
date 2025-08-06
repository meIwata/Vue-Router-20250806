// 匯入 webhistory 路由
import { createWebHistory, createRouter } from 'vue-router'

// 匯入 HomeView 跟 AboutView 元件
import HomeView from '../HomeView.vue'
import AboutView from '../AboutView.vue'
import ContactView from '../ContactView.vue'

// 定義路由
//  / 對應到 HomeView
// about 對應到 AboutView 元件
const routes = [
    { path: '/', name: "home",component: HomeView },
    { path: '/about', name:"about", component: AboutView },
    { path: '/contact', name:"contact", component: ContactView }
]

// 建立路由實例
const router = createRouter({
    history: createWebHistory(),
    routes,
})

// 匯出路由實例
export default router
