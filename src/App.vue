<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="app">
    <!-- 导航栏 -->
    <NavBar />

    <!-- 路由出口：/ 显示文章列表，/about 显示关于页 -->
    <main class="container">
      <RouterView />
    </main>

    <!-- 页脚 -->
    <footer class="footer">
      <p>&copy; 2026 My Blog. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.container {
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 20px;
}

.footer {
  text-align: center;
  color: #999;
  font-size: 13px;
  padding: 24px 0;
}
</style>
