import { createApp } from 'vue'
import App from './App.vue'

// 匯入路由器
import router from './router'

// 註冊路由器 挂載app
const app = createApp(App)
app.use(router) // 使用路由器
app.mount('#app') // 挂載到 id 為 app 的元素上