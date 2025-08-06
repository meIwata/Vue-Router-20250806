<template>
<!--  // 標題 Hello Vue Router-->
<!--  // 使用 Vue Router 來實現頁面導覽-->
<!--  // 導覽列包含 Home、About 兩個連結，分別顯示go to Home和go to About-->
<!--  // 當點擊連結時，頁面會切換到對應的路由-->
<!--  // 在導覽列下方顯示當前路由對應的元件-->
  <div id="app">
    <h1>Hello Vue Router</h1>
    <nav>
      <!-- 使用 a 標籤來實現路由導航，導致整個頁面重新加載（刷新）-->
      <a href="/">Go to Home</a> |
      <a href="/about">Go to About</a> |
      <a href="/contact">Go to Contact</a> <br />

      <!-- 使用 router-link 來實現路由導航，只會變更 URL 和組件內容，而不會整個頁面刷新 -->
      <router-link to="/">Go to Home</router-link> |
      <router-link to="/about">Go to About</router-link> |
      <router-link to="/contact">Go to Contact</router-link> <br />
    </nav>
    <router-view></router-view>
  </div>
</template>
<script setup lang="ts">
</script>