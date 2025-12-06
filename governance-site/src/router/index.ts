import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import BylawsPage from '@/pages/BylawsPage.vue'
import CommunityStandardsPage from '@/pages/CommunityStandardsPage.vue'
import DoOcracyPage from '@/pages/DoOcracyPage.vue'
import DecisionMakingPage from '@/pages/DecisionMakingPage.vue'
import MembershipPage from '@/pages/MembershipPage.vue'
import BoardPage from '@/pages/BoardPage.vue'
import ResourcesPage from '@/pages/ResourcesPage.vue'
import AdaptThisPage from '@/pages/AdaptThisPage.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage
  },
  {
    path: '/bylaws',
    name: 'bylaws',
    component: BylawsPage
  },
  {
    path: '/community-standards',
    name: 'community-standards',
    component: CommunityStandardsPage
  },
  {
    path: '/do-ocracy',
    name: 'do-ocracy',
    component: DoOcracyPage
  },
  {
    path: '/decision-making',
    name: 'decision-making',
    component: DecisionMakingPage
  },
  {
    path: '/membership',
    name: 'membership',
    component: MembershipPage
  },
  {
    path: '/board',
    name: 'board',
    component: BoardPage
  },
  {
    path: '/resources',
    name: 'resources',
    component: ResourcesPage
  },
  {
    path: '/adapt-this',
    name: 'adapt-this',
    component: AdaptThisPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  }
})

export default router