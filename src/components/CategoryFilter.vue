<script setup>
import { ref } from 'vue'
const props = defineProps( {
    categories: Array,
    activeCategory: String
})

const emit = defineEmits(['update-category'])

function selectCategory(category) {
    emit('update-category', category)
}
</script>

<template>
    <div class="category-bar">
      <button
        v-for="cate in categories"
        :key="cate"
        :class="{'active': cate === activeCategory}"
        @click="selectCategory(cate)"
        >{{ cate }}</button>
     </div>
</template>

<style scoped>
.category-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.category-bar button {
  padding: 6px 16px;
  border: 1px solid #ddd;
  border-radius: 20px;
  background: #fff;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.category-bar button.active {
  background: #42b883;
  color: #fff;
  border-color: #42b883;
}

.category-bar button:hover {
  border-color: #42b883;
}
</style>
