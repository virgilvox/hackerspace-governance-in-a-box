<template>
  <div class="markdown-page">
    <DocumentHeader
      v-if="frontmatter.title"
      :title="frontmatter.title"
      :description="frontmatter.description"
      :last-updated="frontmatter.lastUpdated ? new Date(frontmatter.lastUpdated) : undefined"
    />

    <div class="markdown-content" v-html="processedHtml"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DocumentHeader from '@/components/document/DocumentHeader.vue'
import { parseMarkdown } from '@/utils/markdownParser'

const props = defineProps<{
  markdown: string
}>()

const parsedContent = computed(() => parseMarkdown(props.markdown))
const frontmatter = computed(() => parsedContent.value.data)

// Process HTML to apply our styles
const processedHtml = computed(() => {
  let html = parsedContent.value.html

  // Apply lead paragraph style for bold-only paragraphs
  html = html.replace(/<p><strong>([^<]+)<\/strong><\/p>/g, '<p class="lead"><strong>$1</strong></p>')

  return html
})
</script>

<style lang="scss" scoped>
.markdown-page {
  max-width: $max-content-width;

  .markdown-content {
    :deep(section) {
      margin-bottom: $space-7;
    }

    :deep(h1), :deep(h2), :deep(h3), :deep(h4), :deep(h5), :deep(h6) {
      line-height: $line-height-heading;
      font-weight: 600;
      margin-bottom: $space-3;
      color: $color-text;
    }

    :deep(h1) {
      font-size: $font-size-3xl;
      margin-bottom: $space-5;
      font-weight: 700;
      letter-spacing: -0.02em;
    }

    :deep(h2) {
      font-size: $font-size-2xl;
      margin-top: $space-7;
      margin-bottom: $space-4;
      padding-bottom: $space-2;
      border-bottom: 1px solid $color-border;
    }

    :deep(h3) {
      font-size: $font-size-xl;
      margin-top: $space-6;
      margin-bottom: $space-3;
      color: $color-accent;
    }

    :deep(h4) {
      font-size: $font-size-lg;
      margin-top: $space-5;
      margin-bottom: $space-3;
    }

    :deep(p) {
      margin-bottom: $space-4;
      max-width: $max-content-width;

      &:last-child {
        margin-bottom: 0;
      }
    }

    :deep(.lead) {
      font-size: $font-size-lg;
      line-height: 1.5;
      color: $color-text-muted;
      margin-bottom: $space-5;
    }

    :deep(ul), :deep(ol) {
      margin-bottom: $space-4;
      padding-left: $space-5;

      li {
        margin-bottom: $space-2;
      }
    }

    :deep(blockquote) {
      border-left: 4px solid $color-border;
      padding-left: $space-4;
      margin: $space-4 0;
      color: $color-text-muted;
    }

    :deep(table) {
      width: 100%;
      border-collapse: collapse;
      margin: $space-5 0;
      font-size: $font-size-sm;

      th, td {
        padding: $space-3;
        text-align: left;
        border-bottom: 1px solid $color-border;
      }

      th {
        font-weight: 600;
        background-color: $color-paper-light;
      }

      tbody tr:hover {
        background-color: rgba($color-paper-light, 0.5);
      }
    }

    :deep(code) {
      font-family: $font-family-mono;
      font-size: 0.875em;
      background-color: $color-paper-light;
      padding: 2px 6px;
      border-radius: $radius-sm;
    }

    :deep(pre) {
      font-family: $font-family-mono;
      font-size: 0.875rem;
      background-color: $color-paper-light;
      padding: $space-4;
      border-radius: $radius-md;
      overflow-x: auto;

      code {
        background: transparent;
        padding: 0;
      }
    }

    // Custom component styles
    :deep(.callout-box) {
      display: flex;
      gap: $space-3;
      padding: $space-4;
      margin: $space-5 0;
      border-radius: $radius-md;
      border-left: 4px solid;

      &.callout-info {
        background-color: rgba($color-accent, 0.05);
        border-color: $color-accent;
      }

      &.callout-warning {
        background-color: rgba($color-warning, 0.05);
        border-color: $color-warning;
      }

      &.callout-tip {
        background-color: $color-paper-light;
        border-color: $color-text-muted;
      }

      .callout-title {
        margin-bottom: $space-2;
        font-size: $font-size-md;
        font-weight: 600;
      }

      .callout-content {
        flex: 1;
        color: $color-text;

        p {
          margin-bottom: $space-2;

          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }

    :deep(.step) {
      padding: $space-4;
      margin-bottom: $space-3;
      background-color: $color-paper-light;
      border-left: 4px solid $color-accent;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin-bottom: $space-2;
      }

      p {
        margin: 0;
      }
    }

    :deep(.decision-level) {
      padding: $space-4;
      border-radius: $radius-md;
      border: 2px solid;
      margin-bottom: $space-4;

      &.individual {
        background-color: rgba($color-success, 0.05);
        border-color: $color-success;

        h3 {
          color: $color-success;
        }
      }

      &.feedback {
        background-color: rgba($color-warning, 0.05);
        border-color: $color-warning;

        h3 {
          color: $color-warning;
        }
      }

      &.consensus {
        background-color: rgba($color-accent, 0.05);
        border-color: $color-accent;

        h3 {
          color: $color-accent;
        }
      }
    }

    // Membership cards styling
    :deep(.membership-grid) {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: $space-4;
      margin: $space-5 0;
    }

    :deep(.membership-card) {
      padding: $space-5;
      border: 2px solid $color-border;
      border-radius: $radius-md;
      text-align: center;

      &.featured {
        border-color: $color-accent;
        background-color: rgba($color-accent, 0.02);
      }

      h3 {
        color: $color-accent;
        margin-bottom: $space-2;
      }

      .price {
        font-size: $font-size-2xl;
        font-weight: 700;
        color: $color-text;
        margin: $space-3 0;
      }

      ul {
        text-align: left;
        margin: $space-4 0;
        padding-left: $space-4;
      }

      .note {
        font-size: $font-size-sm;
        color: $color-text-muted;
        font-style: italic;
      }
    }

    // Decision cards for Do-ocracy page
    :deep(.decision-grid) {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: $space-4;
      margin: $space-5 0;
    }

    :deep(.decision-card) {
      padding: $space-4;
      border-radius: $radius-md;

      h3 {
        margin-bottom: $space-3;
        font-size: $font-size-lg;
      }

      ul {
        margin: 0;
        padding-left: $space-4;
      }

      &.act {
        background-color: rgba($color-success, 0.05);
        border: 2px solid $color-success;

        h3 {
          color: $color-success;
        }
      }

      &.discuss {
        background-color: rgba($color-warning, 0.05);
        border: 2px solid $color-warning;

        h3 {
          color: $color-warning;
        }
      }

      &.vote {
        background-color: rgba($color-accent, 0.05);
        border: 2px solid $color-accent;

        h3 {
          color: $color-accent;
        }
      }
    }

    // Membership steps
    :deep(.membership-steps) {
      display: grid;
      gap: $space-3;
      margin: $space-5 0;

      .step {
        display: flex;
        gap: $space-4;

        h3 {
          white-space: nowrap;
        }
      }
    }

    // Example boxes for Do-ocracy page
    :deep(.example-box) {
      padding: $space-5;
      margin: $space-4 0;
      background-color: $color-paper-light;
      border-radius: $radius-md;

      h3 {
        color: $color-accent;
        margin-bottom: $space-3;
      }

      ol {
        margin: $space-3 0;
      }

      p {
        &:last-child {
          margin-bottom: 0;
        }

        em {
          color: $color-text-muted;
        }
      }
    }

    // Tips grid for Do-ocracy page
    :deep(.tips-grid) {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: $space-4;
      margin: $space-5 0;

      .tip {
        padding: $space-3;
        background-color: $color-paper-light;
        border-radius: $radius-md;

        h4 {
          color: $color-accent;
          margin-bottom: $space-2;
        }

        p {
          margin: 0;
          font-size: $font-size-sm;
        }
      }
    }
  }
}</style>