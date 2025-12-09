<template>
  <section class="document-section" :id="section.id">
    <component :is="headingTag" class="section-title">
      {{ section.title }}
    </component>
    <div class="section-content" v-html="renderedContent"></div>

    <div v-if="section.subsections && section.subsections.length > 0" class="subsections">
      <DocumentSection
        v-for="subsection in section.subsections"
        :key="subsection.id"
        :section="subsection"
        :level="level + 1"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DocumentSection as IDocumentSection } from '@/types'

interface Props {
  section: IDocumentSection
  level?: number
}

const props = withDefaults(defineProps<Props>(), {
  level: 2
})

const headingTag = computed(() => {
  const tag = `h${Math.min(props.level, 6)}`
  return tag
})

const renderedContent = computed(() => {
  // Basic markdown-like rendering
  let html = props.section.content

  // Convert bold text
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')

  // Convert italic text
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>')

  // Convert line breaks to paragraphs
  html = html.split('\n\n').map(p => `<p>${p}</p>`).join('')

  return html
})
</script>

<style lang="scss" scoped>
.document-section {
  margin-bottom: $space-6;

  &:last-child {
    margin-bottom: 0;
  }
}

.section-title {
  margin-top: $space-6;
  margin-bottom: $space-4;

  &:first-child {
    margin-top: 0;
  }
}

.section-content {
  :deep(p) {
    margin-bottom: $space-4;

    &:last-child {
      margin-bottom: 0;
    }
  }

  :deep(ul), :deep(ol) {
    margin-bottom: $space-4;
    padding-left: $space-5;
  }

  :deep(li) {
    margin-bottom: $space-2;
  }

  :deep(blockquote) {
    margin: $space-4 0;
    padding-left: $space-4;
    border-left: 4px solid $color-border;
    color: $color-text-muted;
  }
}

.subsections {
  margin-top: $space-5;
  padding-left: $space-4;
  border-left: 2px solid $color-border;
}
</style>