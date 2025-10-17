<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  console.log('teeeesting!');
})

</script>

<template>
  <main class="p-8">
    <RouterView />
  </main>
</template>