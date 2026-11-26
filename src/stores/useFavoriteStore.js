import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFavoriteStore = defineStore('favorite', () => {
    const favoriteIds = ref([])
    const saved = localStorage.getItem('blog-favorites')
    if (saved) {
        favoriteIds.value = JSON.parse(saved)
    }
    const favoritesCount = computed(() => favoriteIds.value.length)

    const isFavorite = (id) => favoriteIds.value.includes(id)

    const toggleFavorite = (id) => {
        if (isFavorite(id)) {
            favoriteIds.value = favoriteIds.value.filter((i) => i !== id)
        } else {
            favoriteIds.value.push(id)
        }
        localStorage.setItem('blog-favorites', JSON.stringify(favoriteIds.value))
    }

    return {
        favoriteIds,
        favoritesCount,
        isFavorite,
        toggleFavorite,
    }
})