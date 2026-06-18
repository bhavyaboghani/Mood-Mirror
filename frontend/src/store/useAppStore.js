import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAppStore = create(
  persist(
    (set, get) => ({
      // Session
      sessionId: crypto.randomUUID(),

      // Journey progress
      currentChapter: 0,
      completedChapters: [],
      chapterScores: {},

      // Sentiment results (live)
      lastAnalysis: null,
      analysisHistory: [],

      // UI state
      backgroundProgress: 0,   // 0 = dark, 1 = light
      isMuted: false,
      showScience: false,       // teacher/science mode toggle

      // Actions
      setChapter: (id) => set({ currentChapter: id }),

      completeChapter: (id, score = 100) => set(state => ({
        completedChapters: [...new Set([...state.completedChapters, id])],
        chapterScores: { ...state.chapterScores, [id]: score },
      })),

      setAnalysis: (result) => set(state => ({
        lastAnalysis: result,
        analysisHistory: [result, ...state.analysisHistory].slice(0, 20),
      })),

      setBackgroundProgress: (val) => {
        const clamped = Math.max(0, Math.min(1, val))
        document.documentElement.style.setProperty('--progress', clamped)
        set({ backgroundProgress: clamped })
      },

      toggleMute:        () => set(s => ({ isMuted: !s.isMuted })),
      toggleShowScience: () => set(s => ({ showScience: !s.showScience })),

      reset: () => set({
        currentChapter: 0,
        completedChapters: [],
        chapterScores: {},
        lastAnalysis: null,
        analysisHistory: [],
        backgroundProgress: 0,
      }),
    }),
    {
      name: 'mood-mirror-state',
      partialize: (s) => ({
        sessionId:         s.sessionId,
        completedChapters: s.completedChapters,
        chapterScores:     s.chapterScores,
        isMuted:           s.isMuted,
      }),
    }
  )
)

export default useAppStore
