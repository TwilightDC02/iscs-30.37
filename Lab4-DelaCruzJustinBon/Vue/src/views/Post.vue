<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const post = ref(null)
const error = ref(null)

onMounted(async () => {
  try {
    const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${route.params.id}`)
    post.value = response.data
  } catch (err) {
    error.value = 'Failed to fetch post'
  }
})
</script>

<template>
  <div class="p-8">
    <div v-if="error" class="text-red-500">{{ error }}</div>
    <div v-else-if="post">
      <h1 class="text-3xl font-bold mb-2">{{ post.title }}</h1>
      <p class="mb-6">{{ post.body }}</p>
      <RouterLink to="/posts" class="text-blue-600 hover:underline">Back to posts</RouterLink>
    </div>
  </div>
</template>
