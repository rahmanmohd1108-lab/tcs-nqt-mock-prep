'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Section = 'verbal' | 'aptitude' | 'reasoning'
export type ExamMode = 'full' | 'section' | 'quick' | 'year-wise'
export type ViewMode = 'home' | 'setup' | 'exam' | 'results' | 'profile' | 'review'

export interface Question {
  id: string
  year: number
  section: Section
  topic: string
  questionText: string
  options: [string, string, string, string]
  correctAnswer: number
  solution1: string
  solution2: string
}

export interface ExamResult {
  id: string
  date: number
  mode: ExamMode
  year: number | 'all'
  section: Section | 'all'
  totalQuestions: number
  correct: number
  incorrect: number
  unanswered: number
  timeTaken: number
  answers: Record<string, number>
  questions: Question[]
  topicBreakdown: Record<string, { total: number; correct: number }>
  sectionBreakdown: Record<string, { total: number; correct: number }>
}

interface ExamState {
  currentView: ViewMode
  examMode: ExamMode
  selectedYear: number | 'all'
  selectedSection: Section | 'all'
  questions: Question[]
  currentQuestionIndex: number
  answers: Record<string, number>
  markedForReview: string[]
  timePerQuestion: Record<string, number>
  examStartTime: number
  examEndTime: number
  questionTimer: number
  timerActive: boolean
  showSolution1: string | null
  showSolution2: string | null
  examHistory: ExamResult[]
  lastResult: ExamResult | null

  setView: (view: ViewMode) => void
  setExamMode: (mode: ExamMode) => void
  setSelectedYear: (year: number | 'all') => void
  setSelectedSection: (section: Section | 'all') => void
  startExam: (questions: Question[]) => void
  answerQuestion: (questionId: string, optionIndex: number) => void
  toggleReview: (questionId: string) => void
  nextQuestion: () => void
  prevQuestion: () => void
  goToQuestion: (index: number) => void
  setShowSolution1: (questionId: string | null) => void
  setShowSolution2: (questionId: string | null) => void
  submitExam: () => void
  resetExam: () => void
  tick: () => void
  clearHistory: () => void
}

export const useExamStore = create<ExamState>()(
  persist(
    (set, get) => ({
      currentView: 'home',
      examMode: 'full',
      selectedYear: 'all',
      selectedSection: 'all',
      questions: [],
      currentQuestionIndex: 0,
      answers: {},
      markedForReview: [],
      timePerQuestion: {},
      examStartTime: 0,
      examEndTime: 0,
      questionTimer: 180,
      timerActive: false,
      showSolution1: null,
      showSolution2: null,
      examHistory: [],
      lastResult: null,

      setView: (view) => set({ currentView: view }),
      setExamMode: (mode) => set({ examMode: mode }),
      setSelectedYear: (year) => set({ selectedYear: year }),
      setSelectedSection: (section) => set({ selectedSection: section }),

      startExam: (questions) =>
        set({
          questions,
          currentQuestionIndex: 0,
          answers: {},
          markedForReview: [],
          timePerQuestion: {},
          examStartTime: Date.now(),
          examEndTime: 0,
          questionTimer: 180,
          timerActive: true,
          showSolution1: null,
          showSolution2: null,
          currentView: 'exam',
        }),

      answerQuestion: (questionId, optionIndex) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: optionIndex },
        })),

      toggleReview: (questionId) =>
        set((state) => ({
          markedForReview: state.markedForReview.includes(questionId)
            ? state.markedForReview.filter((id) => id !== questionId)
            : [...state.markedForReview, questionId],
        })),

      nextQuestion: () =>
        set((state) => ({
          currentQuestionIndex: Math.min(
            state.currentQuestionIndex + 1,
            state.questions.length - 1
          ),
          questionTimer: 180,
          showSolution1: null,
          showSolution2: null,
        })),

      prevQuestion: () =>
        set((state) => ({
          currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
          questionTimer: 180,
          showSolution1: null,
          showSolution2: null,
        })),

      goToQuestion: (index) =>
        set({
          currentQuestionIndex: index,
          questionTimer: 180,
          showSolution1: null,
          showSolution2: null,
        }),

      setShowSolution1: (questionId) => set({ showSolution1: questionId }),
      setShowSolution2: (questionId) => set({ showSolution2: questionId }),

      submitExam: () => {
        const state = get()
        const endTime = Date.now()
        const timeTaken = Math.round((endTime - state.examStartTime) / 1000)

        let correct = 0
        let incorrect = 0
        let unanswered = 0
        const topicBreakdown: Record<string, { total: number; correct: number }> = {}
        const sectionBreakdown: Record<string, { total: number; correct: number }> = {}

        state.questions.forEach((q) => {
          const answer = state.answers[q.id]
          if (answer === undefined) {
            unanswered++
          } else if (answer === q.correctAnswer) {
            correct++
          } else {
            incorrect++
          }

          if (!topicBreakdown[q.topic]) {
            topicBreakdown[q.topic] = { total: 0, correct: 0 }
          }
          topicBreakdown[q.topic].total++
          if (answer === q.correctAnswer) {
            topicBreakdown[q.topic].correct++
          }

          if (!sectionBreakdown[q.section]) {
            sectionBreakdown[q.section] = { total: 0, correct: 0 }
          }
          sectionBreakdown[q.section].total++
          if (answer === q.correctAnswer) {
            sectionBreakdown[q.section].correct++
          }
        })

        const result: ExamResult = {
          id: `exam_${Date.now()}`,
          date: Date.now(),
          mode: state.examMode,
          year: state.selectedYear,
          section: state.selectedSection,
          totalQuestions: state.questions.length,
          correct,
          incorrect,
          unanswered,
          timeTaken,
          answers: state.answers,
          questions: state.questions,
          topicBreakdown,
          sectionBreakdown,
        }

        set({
          examEndTime: endTime,
          timerActive: false,
          lastResult: result,
          examHistory: [...state.examHistory, result],
          currentView: 'results',
        })
      },

      resetExam: () =>
        set({
          questions: [],
          currentQuestionIndex: 0,
          answers: {},
          markedForReview: [],
          timePerQuestion: {},
          examStartTime: 0,
          examEndTime: 0,
          questionTimer: 180,
          timerActive: false,
          showSolution1: null,
          showSolution2: null,
          currentView: 'home',
        }),

      tick: () =>
        set((state) => {
          if (state.questionTimer <= 0) return { questionTimer: 0 }
          return { questionTimer: state.questionTimer - 1 }
        }),

      clearHistory: () => set({ examHistory: [] }),
    }),
    {
      name: 'tcs-nqt-storage',
      partialize: (state) => ({
        examHistory: state.examHistory,
      }),
    }
  )
)
