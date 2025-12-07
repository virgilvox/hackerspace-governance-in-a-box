<template>
  <MarkdownPage v-if="markdown" :markdown="markdown" />
  <div v-else>Loading...</div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import MarkdownPage from '@/components/MarkdownPage.vue'
import { useMarkdown } from '@/composables/useMarkdown'

const markdown = ref('')
const { loadMarkdown } = useMarkdown()

onMounted(async () => {
  try {
    markdown.value = await loadMarkdown('community-standards')
  } catch (e) {
    console.error('Failed to load markdown:', e)
  }
})
</script>