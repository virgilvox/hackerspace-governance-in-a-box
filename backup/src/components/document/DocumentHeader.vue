<template>
  <header class="document-header">
    <h1 class="document-title">{{ title }}</h1>
    <p v-if="description" class="document-description lead">
      {{ description }}
    </p>
    <div v-if="showMeta" class="document-meta">
      <span v-if="lastUpdated" class="meta-item">
        <Calendar :size="16" />
        Last updated: {{ formatDate(lastUpdated) }}
      </span>
      <span v-if="readingTime" class="meta-item">
        <Clock :size="16" />
        {{ readingTime }} min read
      </span>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Calendar, Clock } from 'lucide-vue-next'

interface Props {
  title: string
  description?: string
  lastUpdated?: Date
  readingTime?: number
  showMeta?: boolean
}

withDefaults(defineProps<Props>(), {
  showMeta: true
})

const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}
</script>

<style lang="scss" scoped>
.document-header {
  margin-bottom: $space-7;
  padding-bottom: $space-5;
  border-bottom: 2px solid $color-border;
}

.document-title {
  margin-bottom: $space-4;
}

.document-description {
  margin-bottom: $space-4;
  color: $color-text-muted;
}

.document-meta {
  display: flex;
  flex-wrap: wrap;
  gap: $space-4;
  font-size: $font-size-sm;
  color: $color-text-muted;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: $space-2;
}
</style>