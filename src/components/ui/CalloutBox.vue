<template>
  <div class="callout-box" :class="[`callout-${type}`]">
    <div class="callout-icon">
      <component :is="iconComponent" :size="20" />
    </div>
    <div class="callout-content">
      <h4 v-if="title" class="callout-title">{{ title }}</h4>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Info, AlertTriangle, CheckCircle, XCircle, Lightbulb } from 'lucide-vue-next'

interface Props {
  type?: 'info' | 'warning' | 'success' | 'error' | 'tip'
  title?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info'
})

const iconComponent = computed(() => {
  const icons = {
    info: Info,
    warning: AlertTriangle,
    success: CheckCircle,
    error: XCircle,
    tip: Lightbulb
  }
  return icons[props.type]
})
</script>

<style lang="scss" scoped>
.callout-box {
  display: flex;
  gap: $space-3;
  padding: $space-4;
  margin: $space-5 0;
  border-radius: $radius-md;
  border-left: 4px solid;

  &.callout-info {
    background-color: rgba($color-accent, 0.05);
    border-color: $color-accent;
    color: darken($color-accent, 10%);
  }

  &.callout-warning {
    background-color: rgba($color-warning, 0.05);
    border-color: $color-warning;
    color: darken($color-warning, 10%);
  }

  &.callout-success {
    background-color: rgba($color-success, 0.05);
    border-color: $color-success;
    color: darken($color-success, 10%);
  }

  &.callout-error {
    background-color: rgba($color-error, 0.05);
    border-color: $color-error;
    color: darken($color-error, 10%);
  }

  &.callout-tip {
    background-color: $color-paper-light;
    border-color: $color-text-muted;
    color: $color-text;
  }
}

.callout-icon {
  flex-shrink: 0;
  display: flex;
  align-items: flex-start;
  padding-top: 2px;
}

.callout-content {
  flex: 1;
  color: $color-text;

  :deep(p) {
    margin-bottom: $space-2;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.callout-title {
  margin-bottom: $space-2;
  font-size: $font-size-md;
  font-weight: 600;
}
</style>