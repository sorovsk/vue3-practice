<!-- 文件路径：src/views/PostView.vue -->
<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { usePosts } from '../composables/usePosts'
import { useFavoriteStore } from '@/stores/useFavoriteStore'


const route = useRoute()
// 用 computed 跟随参数变化：从 /post/1 跳到 /post/2 时组件会被复用，必须响应式读取
const id = computed(() => route.params.id)


const favoriteStore = useFavoriteStore()
function handleFavoriteClick(e) {
    e.preventDefault() // 阻止默认跳转行为
    // 路由参数是字符串，必须转成数字，否则和卡片里保存的数字 id 对不上
    favoriteStore.toggleFavorite(Number(id.value))
}

// usePosts 内部已在挂载时请求 /posts.json，这里只取数据和查询方法，避免重复请求
const { getArticleById, isLoading, error } = usePosts()

// 根据 ID 查找当前文章
const article = computed(() => getArticleById(id.value))
</script>

<template>
  <div class="post-view">
    <!-- 文章不存在 -->
    <div v-if="!article" class="not-found">
      <h2>文章不存在</h2>
      <p>找不到 ID 为 {{ id }} 的文章</p>
      <RouterLink to="/">返回首页</RouterLink>
    </div>

    <!-- 文章存在，展示完整内容 -->
    <article v-else>
      <span class="category-tag">{{ article.category }}</span>
      <h1>{{ article.title }}</h1>
      <time>{{ article.date }}</time>
      
      <!-- v-html 渲染 HTML 字符串 -->
      <div class="content" v-html="article.content"></div>

      <!-- 收藏按钮：已收藏显示实心，未收藏显示空心 -->
        <button class="fav-btn" @click="handleFavoriteClick">
          {{ favoriteStore.isFavorite(article.id) ? '&#x2665;' : '♡' }}
        </button>
    
      <RouterLink to="/" class="back-link">← 返回首页</RouterLink>
    </article>
  </div>
</template>

<style scoped>
.post-view {
  max-width: 720px;
  margin: 40px auto;
  padding: 0 20px;
}

.category-tag {
  display: inline-block;
  padding: 4px 12px;
  background: #e8f5e9;
  color: #42b883;
  border-radius: 12px;
  font-size: 13px;
  margin-bottom: 12px;
}

h1 {
  font-size: 32px;
  margin-bottom: 12px;
  line-height: 1.4;
}

time {
  display: block;
  color: #999;
  font-size: 14px;
  margin-bottom: 30px;
}

.content {
  line-height: 1.8;
  font-size: 16px;
  color: #333;
}

.content :deep(h2) {
  margin: 24px 0 12px;
  font-size: 22px;
}

.content :deep(p) {
  margin-bottom: 12px;
}

.back-link {
  display: inline-block;
  margin-top: 40px;
  color: #42b883;
  text-decoration: none;
}

.not-found {
  text-align: center;
  padding: 60px 0;
}

.fav-btn {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #e74c3c;
  padding: 4px 8px;
}
.fav-btn:hover {
  transform: scale(1.2);
}
</style>