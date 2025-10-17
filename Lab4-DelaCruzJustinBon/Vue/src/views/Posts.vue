<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import axios from 'axios'

const posts = ref([])
const error = ref(null)

onMounted(async () => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
    posts.value = response.data
    console.log(posts);
  } catch (err) {
    error.value = 'Failed to fetch posts'
  }
})
</script>

<template>
  <div class="p-8">
    <RouterLink to="/" class="text-blue-600 hover:underline">Dictionary</RouterLink>
    <h1 class="text-4xl font-bold mb-4">Posts</h1>

    <div v-if="error" class="text-red-500">{{ error }}</div>

    <ul v-else>
      <li v-for="post in posts" :key="post.id" class="mb-2">
        <RouterLink :to="`/posts/${post.id}`" class="text-blue-600 hover:underline"> {{ post.title }}</RouterLink>
        <p>{{ post.body }}</p>
      </li>
    </ul>
  </div>
</template>
