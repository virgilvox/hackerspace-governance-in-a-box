import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { NavItem } from '@/types'

export const useNavigationStore = defineStore('navigation', () => {
  const navItems = ref<NavItem[]>([
    {
      id: 'home',
      title: 'Introduction',
      path: '/'
    },
    {
      id: 'bylaws',
      title: 'Bylaws',
      path: '/bylaws'
    },
    {
      id: 'community-standards',
      title: 'Community Standards',
      path: '/community-standards'
    },
    {
      id: 'do-ocracy',
      title: 'Do-ocracy Guide',
      path: '/do-ocracy'
    },
    {
      id: 'decision-making',
      title: 'Decision Making',
      path: '/decision-making'
    },
    {
      id: 'membership',
      title: 'Membership',
      path: '/membership'
    },
    {
      id: 'board',
      title: 'The Board',
      path: '/board'
    },
    {
      id: 'resources',
      title: 'Resources',
      path: '/resources'
    },
    {
      id: 'adapt-this',
      title: 'Adapt This',
      path: '/adapt-this'
    }
  ])

  const isMenuOpen = ref(false)
  const activeSection = ref<string>('')

  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
  }

  const closeMenu = () => {
    isMenuOpen.value = false
  }

  const setActiveSection = (sectionId: string) => {
    activeSection.value = sectionId
  }

  return {
    navItems,
    isMenuOpen,
    activeSection,
    toggleMenu,
    closeMenu,
    setActiveSection
  }
})