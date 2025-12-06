import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Hackerspace } from '@/types'

export const useHackerspaceStore = defineStore('hackerspace', () => {
  const hackerspace = ref<Hackerspace>({
    name: 'HeatSync Labs',
    location: 'Mesa, Arizona',
    website: 'https://heatsynclabs.org',
    established: new Date('2009-01-01')
  })

  const updateHackerspace = (updates: Partial<Hackerspace>) => {
    hackerspace.value = { ...hackerspace.value, ...updates }
  }

  return {
    hackerspace,
    updateHackerspace
  }
})