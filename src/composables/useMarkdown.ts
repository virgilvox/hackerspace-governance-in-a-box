import { ref } from 'vue'
import type { Ref } from 'vue'

// Import all markdown files
const markdownFiles = import.meta.glob('/src/content/pages/*.md', {
  query: '?raw',
  import: 'default',
  eager: false
})

export function useMarkdown() {
  const loading = ref(false)
  const error = ref<string | null>(null)

  const loadMarkdown = async (pageName: string): Promise<string> => {
    loading.value = true
    error.value = null

    try {
      const path = `/src/content/pages/${pageName}.md`

      if (markdownFiles[path]) {
        const content = await markdownFiles[path]() as string
        return content
      } else {
        throw new Error(`Markdown file not found: ${pageName}`)
      }
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load markdown'
      throw e
    } finally {
      loading.value = false
    }
  }

  const loadMarkdownSync = (pageName: string): Ref<string> => {
    const content = ref('')

    loadMarkdown(pageName).then(md => {
      content.value = md
    }).catch(e => {
      console.error('Failed to load markdown:', e)
    })

    return content
  }

  return {
    loading,
    error,
    loadMarkdown,
    loadMarkdownSync
  }
}