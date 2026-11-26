<script setup>
import BlogCard from '../components/BlogCard.vue'
import CategoryFilter from '../components/CategoryFilter.vue'

import { ref, computed, onMounted } from 'vue'
import { articles as articleList } from '../data/articles'

import { usePosts } from '../composables/usePosts'

const { 
  filteredArticles, 
  getArticleById, 
  setCategory, 
  fetchPosts, 
  articles, 
  isLoading, 
  error, 
  keyword, 
  activeCategory, 
  categories 
} = usePosts()
</script>

<template>
    <!-- 搜索框 -->
    <div class="search-bar">
      <input
       v-model="keyword"
       type="text"
       placeholder="搜索文章标题或摘要..."
       class="search-input"
     />
      <span v-if="keyword" class="clear-btn" @click="keyword = ''">✕</span>
    </div>

    <h2 class="section-title">最新文章</h2>
    <CategoryFilter 
      :categories="categories"
      :active-category="activeCategory"
      @update-category="setCategory"
    />

    <p class="result-info">共 {{ filteredArticles.length }} 篇文章</p>

    <!-- 加载中状态 -->
    <p v-if="isLoading" class="status-msg">加载中，请稍候...</p>

    <!-- 错误状态 -->
    <p v-else-if="error" class="status-msg error">
      加载失败：{{ error }}
      <button @click="fetchArticles">重试</button>
    </p>
    
     <p class="empty-tip" v-if="!filteredArticles.length">暂无文章</p>
     <div v-else class="article-grid">
       <BlogCard 
       v-for="article in filteredArticles" 
       :key="article.id" 
       :id="article.id"
       :title="article.title"
       :summary="article.summary"
       :date="article.date"
       :category="article.category"
       />
     </div>
</template>

<style scoped>
.home { max-width: 960px; margin: 0 auto; padding: 20px; }
.search-bar {
  position: relative;
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 12px 40px 12px 16px;
  border: 2px solid #eee;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: #42b883;
}

.clear-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #999;
  font-size: 18px;
}

.section-title { font-size: 24px; margin-bottom: 20px; }
.result-info { color: #999; font-size: 14px; margin-bottom: 16px; }
.article-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 20px;
}
.empty-tip { text-align: center; color: #999; padding: 60px 0; }
</style>
