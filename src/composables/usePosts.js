import { ref, onMounted, computed } from 'vue'

export function usePosts() {
    const articles = ref([])
    const isLoading = ref(true)
    const error = ref(null)
    const keyword = ref('')  
    const activeCategory = ref('全部')

    const categories = computed(() => {
        const cates = articles.value.map(art => art.category)
        return ['全部', ...new Set(cates)]
    })

    // computed 会自动追踪 keyword 和 activeCategory 的变化
    // 任何一项变了，过滤结果都会自动重新计算
    const filteredArticles = computed(() => {
        let result = articles.value

        // 第一步：按分类过滤
        if (activeCategory.value !== '全部') {
            result = result.filter(a => a.category === activeCategory.value)
        }

        // 第二步：按关键词过滤（搜索标题和摘要）
        if (keyword.value.trim()) {
            const kw = keyword.value.trim().toLowerCase()
            result = result.filter(a =>
            a.title.toLowerCase().includes(kw) ||
            a.summary.toLowerCase().includes(kw)
            )
        }

        return result
    })

    // 根据 ID 查找单篇文章（路由参数是字符串，统一转成数字再比较）
  function getArticleById(id) {
    return articles.value.find(a => a.id === Number(id))
  }

  // 切换分类
  function setCategory(cat) {
    activeCategory.value = cat
  }

  // 加载数据
  async function fetchPosts() {
    isLoading.value = true
    error.value = null
    try {
      const res = await fetch('/posts.json')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      articles.value = await res.json()
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

    // 组件挂载时自动加载
    onMounted(() => {
        fetchPosts()
    })

    return {
        filteredArticles,
        getArticleById,
        setCategory,
        fetchPosts,
        // 其他相关属性
        articles,
        isLoading,
        error,
        keyword,
        activeCategory,
        categories,
    }
}