<template>
  <aside
    class="app-sidebar"
    :class="{ open: navigationStore.isMenuOpen }"
    id="navigation-menu"
  >
    <nav class="sidebar-nav" role="navigation">
      <router-link
        v-for="item in navigationStore.navItems"
        :key="item.id"
        :to="item.path"
        class="sidebar-link"
        :class="{ active: $route.path === item.path }"
        @click="navigationStore.closeMenu()"
      >
        <span class="sidebar-link-text">{{ item.title }}</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <p class="text-small text-muted">
        Governance in a Box
      </p>
      <p class="text-xs text-muted">
        Adapt for your hackerspace
      </p>
    </div>
  </aside>

  <div
    v-if="navigationStore.isMenuOpen"
    class="sidebar-backdrop lg:d-none"
    @click="navigationStore.closeMenu()"
  ></div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useNavigationStore } from '@/stores/navigation'

const route = useRoute()
const navigationStore = useNavigationStore()
</script>

<style lang="scss" scoped>
.app-sidebar {
  position: fixed;
  top: $header-height;
  left: 0;
  bottom: 0;
  width: $sidebar-width;
  background-color: $color-paper-light;
  border-right: 1px solid $color-border;
  transform: translateX(-100%);
  transition: transform $transition-base;
  z-index: 90;
  display: flex;
  flex-direction: column;

  &.open {
    transform: translateX(0);
  }

  @media (min-width: $breakpoint-lg) {
    transform: translateX(0);
  }
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: $space-4;
}

.sidebar-link {
  display: block;
  padding: $space-3 $space-4;
  margin-bottom: $space-2;
  border-radius: $radius-md;
  font-size: $font-size-sm;
  color: $color-text;
  transition: all $transition-fast;

  &:hover {
    background-color: $color-paper;
    text-decoration: none;
  }

  &.active {
    background-color: $color-paper;
    color: $color-accent;
    font-weight: 600;
  }
}

.sidebar-link-text {
  display: block;
}

.sidebar-footer {
  padding: $space-4;
  border-top: 1px solid $color-border;
}

.sidebar-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 80;
}
</style>