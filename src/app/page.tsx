'use client'

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useExamStore, Question, ExamResult, Section, ViewMode, ExamMode } from '@/store/exam-store'
import { ALL_QUESTIONS, YEARS, SECTIONS, SECTION_INFO, getQuestionsByYear, getQuestionsBySection, getQuestionsByYearAndSection, getRandomQuestions } from '@/data/questions'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import {
  Clock, BookOpen, Calculator, Brain, Play, Settings, BarChart3, User, ChevronLeft, ChevronRight,
  CheckCircle2, XCircle, AlertCircle, Eye, Lightbulb, RotateCcw, Home, Trophy, Target, Zap,
  ArrowRight, Timer, BookmarkPlus, BookmarkCheck, Send, Star, TrendingUp, TrendingDown, Award,
  LayoutGrid, List, Filter, ChevronDown, GraduationCap
} from 'lucide-react'

// ===================== HOME SCREEN =====================
function HomeScreen() {
  const { setView, setExamMode, setSelectedYear, setSelectedSection } = useExamStore()

  const startFullExam = (year: number) => {
    setExamMode('full')
    setSelectedYear(year)
    setSelectedSection('all')
    setView('setup')
  }

  const startSectionPractice = (section: Section) => {
    setExamMode('section')
    setSelectedYear('all')
    setSelectedSection(section)
    setView('setup')
  }

  const startQuickPractice = () => {
    setExamMode('quick')
    setSelectedYear('all')
    setSelectedSection('all')
    setView('setup')
  }

  const startYearWise = () => {
    setExamMode('year-wise')
    setSelectedYear('all')
    setSelectedSection('all')
    setView('setup')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-8 px-4 shadow-lg">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <GraduationCap className="w-10 h-10" />
            <h1 className="text-3xl md:text-4xl font-bold">TCS NQT Basic Foundation</h1>
          </div>
          <p className="text-emerald-100 text-lg">Mock Test Platform — 5 Years (2020-2024) • 325 Questions</p>
          <div className="flex items-center justify-center gap-6 mt-4 text-sm text-emerald-200">
            <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> Verbal: 25Q/yr</span>
            <span className="flex items-center gap-1"><Calculator className="w-4 h-4" /> Aptitude: 20Q/yr</span>
            <span className="flex items-center gap-1"><Brain className="w-4 h-4" /> Reasoning: 20Q/yr</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Exam Mode Cards */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <Play className="w-5 h-5 text-emerald-600" /> Choose Your Exam Mode
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-emerald-300 group" onClick={startYearWise}>
              <CardHeader className="pb-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-2 group-hover:bg-emerald-200 transition-colors">
                  <LayoutGrid className="w-6 h-6 text-emerald-600" />
                </div>
                <CardTitle className="text-lg">Full Exam</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">All 65 questions from any year or combined years</p>
                <Badge className="mt-2 bg-emerald-100 text-emerald-700">65 Q • 195 min</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-teal-300 group" onClick={() => { setExamMode('section'); setView('setup') }}>
              <CardHeader className="pb-3">
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-2 group-hover:bg-teal-200 transition-colors">
                  <List className="w-6 h-6 text-teal-600" />
                </div>
                <CardTitle className="text-lg">Section-wise</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Practice one section at a time across all years</p>
                <Badge className="mt-2 bg-teal-100 text-teal-700">20-25 Q • 60-75 min</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-amber-300 group" onClick={startQuickPractice}>
              <CardHeader className="pb-3">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-2 group-hover:bg-amber-200 transition-colors">
                  <Zap className="w-6 h-6 text-amber-600" />
                </div>
                <CardTitle className="text-lg">Quick Practice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Random 10 questions from any year & section</p>
                <Badge className="mt-2 bg-amber-100 text-amber-700">10 Q • 30 min</Badge>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-purple-300 group" onClick={() => setView('profile')}>
              <CardHeader className="pb-3">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-2 group-hover:bg-purple-200 transition-colors">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Learning Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Track your progress, strengths & weaknesses</p>
                <Badge className="mt-2 bg-purple-100 text-purple-700">Analytics</Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Year-wise Quick Start */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <Filter className="w-5 h-5 text-emerald-600" /> Quick Start by Year
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {YEARS.map(year => (
              <Card key={year} className="hover:shadow-md transition-all cursor-pointer group" onClick={() => startFullExam(year)}>
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-emerald-600 group-hover:text-emerald-700">{year}</p>
                  <p className="text-xs text-gray-500 mt-1">65 Questions</p>
                  <Button size="sm" className="mt-2 w-full bg-emerald-600 hover:bg-emerald-700 text-xs">
                    <Play className="w-3 h-3 mr-1" /> Start
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Section Cards */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-600" /> Practice by Section (All Years)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(Object.entries(SECTION_INFO) as [Section, typeof SECTION_INFO.verbal][]).map(([key, info]) => (
              <Card key={key} className="hover:shadow-lg transition-all cursor-pointer" onClick={() => startSectionPractice(key)}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{ backgroundColor: info.color + '20' }}>
                      {key === 'verbal' ? <BookOpen className="w-6 h-6" style={{ color: info.color }} /> : key === 'aptitude' ? <Calculator className="w-6 h-6" style={{ color: info.color }} /> : <Brain className="w-6 h-6" style={{ color: info.color }} />}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{info.name}</CardTitle>
                      <CardDescription>{info.count} questions × 5 years = {info.count * 5} total</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge style={{ backgroundColor: info.color + '20', color: info.color }}>{info.count * 5} Questions Available</Badge>
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Footer */}
        <Card className="bg-gradient-to-r from-gray-50 to-gray-100">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 3 min per question</span>
              <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> 2 solutions per question</span>
              <span className="flex items-center gap-1"><Trophy className="w-4 h-4" /> Detailed analytics</span>
              <span className="flex items-center gap-1"><Target className="w-4 h-4" /> Topic-wise tracking</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ===================== EXAM SETUP SCREEN =====================
function ExamSetupScreen() {
  const { examMode, selectedYear, selectedSection, setExamMode, setSelectedYear, setSelectedSection, setView, startExam } = useExamStore()
  const [localYear, setLocalYear] = useState<number | 'all'>(selectedYear)
  const [localSection, setLocalSection] = useState<Section | 'all'>(selectedSection)
  const [localMode, setLocalMode] = useState<ExamMode>(examMode)

  const questionCount = useMemo(() => {
    let qs: Question[] = []
    if (localMode === 'quick') return 10
    if (localYear === 'all' && localSection === 'all') qs = ALL_QUESTIONS
    else if (localYear === 'all') qs = getQuestionsBySection(localSection as string)
    else if (localSection === 'all') qs = getQuestionsByYear(localYear as number)
    else qs = getQuestionsByYearAndSection(localYear as number, localSection as string)
    return qs.length
  }, [localYear, localSection, localMode])

  const totalTime = useMemo(() => questionCount * 3, [questionCount])

  const handleStart = () => {
    let questions: Question[] = []
    if (localMode === 'quick') {
      questions = getRandomQuestions(10)
    } else if (localYear === 'all' && localSection === 'all') {
      questions = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5)
    } else if (localYear === 'all') {
      questions = getQuestionsBySection(localSection as string)
    } else if (localSection === 'all') {
      questions = getQuestionsByYear(localYear as number)
    } else {
      questions = getQuestionsByYearAndSection(localYear as number, localSection as string)
    }
    setSelectedYear(localYear)
    setSelectedSection(localSection)
    setExamMode(localMode)
    startExam(questions)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => setView('home')} className="mb-4">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
        </Button>

        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl flex items-center gap-2"><Settings className="w-6 h-6" /> Exam Setup</CardTitle>
            <CardDescription className="text-emerald-100">Configure your mock test</CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {/* Mode Selection */}
            <div>
              <Label className="text-base font-semibold mb-3 block">Exam Mode</Label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'full' as ExamMode, label: 'Full Exam', icon: LayoutGrid, desc: 'All sections' },
                  { value: 'section' as ExamMode, label: 'Section-wise', icon: List, desc: 'One section' },
                  { value: 'year-wise' as ExamMode, label: 'Year-wise', icon: Filter, desc: 'By year' },
                  { value: 'quick' as ExamMode, label: 'Quick Practice', icon: Zap, desc: '10 random Q' },
                ].map(mode => (
                  <button
                    key={mode.value}
                    onClick={() => setLocalMode(mode.value)}
                    className={`p-3 rounded-lg border-2 text-left transition-all ${localMode === mode.value ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <mode.icon className={`w-5 h-5 mb-1 ${localMode === mode.value ? 'text-emerald-600' : 'text-gray-400'}`} />
                    <p className="font-medium text-sm">{mode.label}</p>
                    <p className="text-xs text-gray-500">{mode.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Year Selection */}
            {localMode !== 'quick' && (
              <div>
                <Label className="text-base font-semibold mb-3 block">Year</Label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setLocalYear('all')}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${localYear === 'all' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    All Years
                  </button>
                  {YEARS.map(y => (
                    <button
                      key={y}
                      onClick={() => setLocalYear(y)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${localYear === y ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Section Selection */}
            {localMode !== 'quick' && (
              <div>
                <Label className="text-base font-semibold mb-3 block">Section</Label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setLocalSection('all')}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${localSection === 'all' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    All Sections
                  </button>
                  {SECTIONS.map(s => (
                    <button
                      key={s}
                      onClick={() => setLocalSection(s)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all flex items-center gap-2 ${localSection === s ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      {SECTION_INFO[s].name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Summary */}
            <Card className="bg-emerald-50 border-emerald-200">
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-emerald-700">{questionCount}</p>
                    <p className="text-xs text-emerald-600">Questions</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-700">{totalTime}</p>
                    <p className="text-xs text-emerald-600">Minutes</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-emerald-700">3:00</p>
                    <p className="text-xs text-emerald-600">Per Question</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button onClick={handleStart} size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg py-6">
              <Play className="w-5 h-5 mr-2" /> Start Exam
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ===================== EXAM INTERFACE =====================
function ExamInterface() {
  const {
    questions, currentQuestionIndex, answers, markedForReview, questionTimer,
    showSolution1, showSolution2, answerQuestion, toggleReview, nextQuestion,
    prevQuestion, goToQuestion, setShowSolution1, setShowSolution2, submitExam, tick, timerActive, setView
  } = useExamStore()

  const [showPalette, setShowPalette] = useState(false)
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)
  const currentQuestion = questions[currentQuestionIndex]

  // Timer
  useEffect(() => {
    if (!timerActive) return
    const interval = setInterval(() => {
      tick()
    }, 1000)
    return () => clearInterval(interval)
  }, [timerActive, tick])

  // Auto-move when timer hits 0
  useEffect(() => {
    if (questionTimer === 0 && timerActive) {
      if (currentQuestionIndex < questions.length - 1) {
        nextQuestion()
      }
    }
  }, [questionTimer, timerActive, currentQuestionIndex, questions.length, nextQuestion])

  const timerMinutes = Math.floor(questionTimer / 60)
  const timerSeconds = questionTimer % 60
  const timerColor = questionTimer > 120 ? 'text-emerald-600' : questionTimer > 60 ? 'text-amber-500' : 'text-red-500'
  const timerBg = questionTimer > 120 ? 'bg-emerald-100' : questionTimer > 60 ? 'bg-amber-100' : 'bg-red-100'

  const answeredCount = Object.keys(answers).length
  const markedCount = markedForReview.length
  const progress = (answeredCount / questions.length) * 100

  const sectionIcon = currentQuestion?.section === 'verbal' ? <BookOpen className="w-4 h-4" style={{ color: '#065f46' }} /> : currentQuestion?.section === 'aptitude' ? <Calculator className="w-4 h-4" style={{ color: '#4c1d95' }} /> : <Brain className="w-4 h-4" style={{ color: '#92400e' }} />

  const handleSubmit = () => {
    submitExam()
    setShowSubmitDialog(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setView('home')} className="text-gray-500">
              <Home className="w-4 h-4" />
            </Button>
            <Badge style={{ backgroundColor: currentQuestion?.section === 'verbal' ? '#d1fae5' : currentQuestion?.section === 'aptitude' ? '#ede9fe' : '#fef3c7', color: currentQuestion?.section === 'verbal' ? '#065f46' : currentQuestion?.section === 'aptitude' ? '#4c1d95' : '#92400e' }} className="flex items-center gap-1">
              {sectionIcon} {currentQuestion?.section?.toUpperCase()}
            </Badge>
            <span className="text-sm text-gray-600">Q {currentQuestionIndex + 1}/{questions.length}</span>
          </div>

          <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full ${timerBg}`}>
            <Timer className={`w-5 h-5 ${timerColor}`} />
            <span className={`font-mono text-lg font-bold ${timerColor}`}>
              {timerMinutes}:{timerSeconds.toString().padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowPalette(!showPalette)}>
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
              <DialogTrigger asChild>
                <Button variant="destructive" size="sm"><Send className="w-4 h-4 mr-1" /> Submit</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Submit Exam?</DialogTitle>
                  <DialogDescription>
                    You have answered {answeredCount} out of {questions.length} questions.
                    {questions.length - answeredCount > 0 && ` ${questions.length - answeredCount} questions are unanswered.`}
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowSubmitDialog(false)}>Cancel</Button>
                  <Button variant="destructive" onClick={handleSubmit}>Submit Exam</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <Progress value={progress} className="h-1" />
      </div>

      <div className="flex-1 flex max-w-6xl mx-auto w-full">
        {/* Question Area */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
          {currentQuestion && (
            <div className="space-y-6">
              {/* Question Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">Year: {currentQuestion.year}</Badge>
                    <Badge variant="outline">{currentQuestion.topic}</Badge>
                  </div>
                  <h2 className="text-lg font-medium text-gray-800 leading-relaxed">
                    <span className="font-bold text-emerald-600">Q{currentQuestionIndex + 1}.</span>{' '}
                    {currentQuestion.questionText}
                  </h2>
                </div>
                <Button
                  variant={markedForReview.includes(currentQuestion.id) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => toggleReview(currentQuestion.id)}
                  className={markedForReview.includes(currentQuestion.id) ? 'bg-amber-500 hover:bg-amber-600' : ''}
                >
                  {markedForReview.includes(currentQuestion.id) ? <BookmarkCheck className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
                </Button>
              </div>

              {/* Options */}
              <RadioGroup
                value={answers[currentQuestion.id]?.toString()}
                onValueChange={(val) => answerQuestion(currentQuestion.id, parseInt(val))}
                className="space-y-3"
              >
                {currentQuestion.options.map((opt, idx) => (
                  <div key={idx} className={`flex items-start gap-3 p-3 rounded-lg border-2 transition-all cursor-pointer ${answers[currentQuestion.id] === idx ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <RadioGroupItem value={idx.toString()} id={`opt-${idx}`} className="mt-0.5" />
                    <Label htmlFor={`opt-${idx}`} className="cursor-pointer flex-1 text-gray-700 leading-relaxed">
                      <span className="font-semibold text-emerald-600 mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              {/* Solution Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  className="flex-1 border-emerald-300 hover:bg-emerald-50 text-emerald-700"
                  onClick={() => setShowSolution1(showSolution1 === currentQuestion.id ? null : currentQuestion.id)}
                >
                  <Eye className="w-4 h-4 mr-2" /> Solution 1: Full Explanation
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-amber-300 hover:bg-amber-50 text-amber-700"
                  onClick={() => setShowSolution2(showSolution2 === currentQuestion.id ? null : currentQuestion.id)}
                >
                  <Lightbulb className="w-4 h-4 mr-2" /> Solution 2: Quick Trick
                </Button>
              </div>

              {/* Solution 1 Panel */}
              {showSolution1 === currentQuestion.id && (
                <Card className="border-emerald-300 bg-emerald-50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2 text-emerald-700">
                      <Eye className="w-4 h-4" /> Full Explanation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed text-sm">{currentQuestion.solution1}</p>
                    <div className="mt-3 p-2 bg-emerald-100 rounded text-sm">
                      <span className="font-semibold text-emerald-700">Correct Answer: </span>
                      <span className="font-bold text-emerald-800">{String.fromCharCode(65 + currentQuestion.correctAnswer)}. {currentQuestion.options[currentQuestion.correctAnswer]}</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Solution 2 Panel */}
              {showSolution2 === currentQuestion.id && (
                <Card className="border-amber-300 bg-amber-50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2 text-amber-700">
                      <Lightbulb className="w-4 h-4" /> Quick Trick / Shortcut
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed text-sm">{currentQuestion.solution2}</p>
                    <div className="mt-3 p-2 bg-amber-100 rounded text-sm">
                      <span className="font-semibold text-amber-700">Correct Answer: </span>
                      <span className="font-bold text-amber-800">{String.fromCharCode(65 + currentQuestion.correctAnswer)}. {currentQuestion.options[currentQuestion.correctAnswer]}</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between pt-4 border-t">
                <Button onClick={prevQuestion} disabled={currentQuestionIndex === 0} variant="outline">
                  <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                </Button>
                {currentQuestionIndex < questions.length - 1 ? (
                  <Button onClick={nextQuestion} className="bg-emerald-600 hover:bg-emerald-700">
                    Save & Next <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : (
                  <Button onClick={() => setShowSubmitDialog(true)} className="bg-red-500 hover:bg-red-600">
                    <Send className="w-4 h-4 mr-1" /> Submit Exam
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Question Palette */}
        {showPalette && (
          <div className="w-64 border-l bg-white p-4 overflow-y-auto hidden md:block">
            <h3 className="font-semibold mb-3">Question Palette</h3>
            <div className="grid grid-cols-5 gap-2 mb-4">
              {questions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined
                const isMarked = markedForReview.includes(q.id)
                const isCurrent = idx === currentQuestionIndex
                let bgClass = 'bg-gray-200 text-gray-600'
                if (isCurrent) bgClass = 'bg-emerald-500 text-white'
                else if (isMarked) bgClass = 'bg-amber-400 text-white'
                else if (isAnswered) bgClass = 'bg-green-500 text-white'
                return (
                  <button
                    key={q.id}
                    onClick={() => goToQuestion(idx)}
                    className={`w-9 h-9 rounded text-xs font-medium ${bgClass} hover:opacity-80 transition-opacity`}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-green-500" /> Answered ({answeredCount})</div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-amber-400" /> Marked for Review ({markedCount})</div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-gray-200" /> Not Visited ({questions.length - answeredCount - markedCount})</div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Palette Toggle */}
      {showPalette && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setShowPalette(false)}>
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white p-4 overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="font-semibold mb-3">Question Palette</h3>
            <div className="grid grid-cols-5 gap-2 mb-4">
              {questions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined
                const isMarked = markedForReview.includes(q.id)
                const isCurrent = idx === currentQuestionIndex
                let bgClass = 'bg-gray-200 text-gray-600'
                if (isCurrent) bgClass = 'bg-emerald-500 text-white'
                else if (isMarked) bgClass = 'bg-amber-400 text-white'
                else if (isAnswered) bgClass = 'bg-green-500 text-white'
                return (
                  <button key={q.id} onClick={() => { goToQuestion(idx); setShowPalette(false) }} className={`w-9 h-9 rounded text-xs font-medium ${bgClass}`}>
                    {idx + 1}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ===================== RESULTS SCREEN =====================
function ResultsScreen() {
  const { lastResult, setView, resetExam, examHistory } = useExamStore()
  const [showReview, setShowReview] = useState(false)
  const [reviewIndex, setReviewIndex] = useState(0)

  if (!lastResult) return null

  const { correct, incorrect, unanswered, totalQuestions, timeTaken, sectionBreakdown, topicBreakdown } = lastResult
  const percentage = Math.round((correct / totalQuestions) * 100)
  const grade = percentage >= 80 ? 'Excellent' : percentage >= 60 ? 'Good' : percentage >= 40 ? 'Average' : 'Needs Improvement'
  const gradeColor = percentage >= 80 ? 'text-emerald-600' : percentage >= 60 ? 'text-blue-600' : percentage >= 40 ? 'text-amber-600' : 'text-red-600'

  const sectionData = Object.entries(sectionBreakdown).map(([section, data]) => ({
    name: SECTION_INFO[section as Section]?.name || section,
    correct: data.correct,
    total: data.total,
    percentage: Math.round((data.correct / data.total) * 100),
  }))

  const topicData = Object.entries(topicBreakdown).map(([topic, data]) => ({
    topic,
    correct: data.correct,
    total: data.total,
    percentage: Math.round((data.correct / data.total) * 100),
  })).sort((a, b) => a.percentage - b.percentage)

  const timeMinutes = Math.floor(timeTaken / 60)
  const timeSeconds = timeTaken % 60

  if (showReview && lastResult.questions.length > 0) {
    const q = lastResult.questions[reviewIndex]
    const userAnswer = lastResult.answers[q.id]
    const isCorrect = userAnswer === q.correctAnswer

    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" onClick={() => setShowReview(false)}>
              <ChevronLeft className="w-4 h-4 mr-1" /> Back to Results
            </Button>
            <span className="text-sm text-gray-600">Q {reviewIndex + 1}/{lastResult.questions.length}</span>
          </div>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">{q.year}</Badge>
                <Badge variant="outline">{q.topic}</Badge>
                {isCorrect ? (
                  <Badge className="bg-green-100 text-green-700"><CheckCircle2 className="w-3 h-3 mr-1" /> Correct</Badge>
                ) : userAnswer !== undefined ? (
                  <Badge className="bg-red-100 text-red-700"><XCircle className="w-3 h-3 mr-1" /> Incorrect</Badge>
                ) : (
                  <Badge className="bg-gray-100 text-gray-700"><AlertCircle className="w-3 h-3 mr-1" /> Unanswered</Badge>
                )}
              </div>

              <p className="text-gray-800 leading-relaxed"><strong>Q{reviewIndex + 1}.</strong> {q.questionText}</p>

              {q.options.map((opt, idx) => {
                const isUserAnswer = userAnswer === idx
                const isCorrectAnswer = q.correctAnswer === idx
                let optClass = 'border-gray-200'
                if (isCorrectAnswer) optClass = 'border-green-500 bg-green-50'
                else if (isUserAnswer && !isCorrectAnswer) optClass = 'border-red-500 bg-red-50'
                return (
                  <div key={idx} className={`p-3 rounded-lg border-2 ${optClass}`}>
                    <span className="font-semibold mr-2">{String.fromCharCode(65 + idx)}.</span> {opt}
                    {isCorrectAnswer && <CheckCircle2 className="w-4 h-4 inline ml-2 text-green-600" />}
                    {isUserAnswer && !isCorrectAnswer && <XCircle className="w-4 h-4 inline ml-2 text-red-600" />}
                  </div>
                )
              })}

              <Separator />
              <div className="space-y-3">
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="p-3">
                    <p className="font-semibold text-green-700 text-sm mb-1 flex items-center gap-1"><Eye className="w-3 h-3" /> Full Explanation</p>
                    <p className="text-gray-700 text-sm leading-relaxed">{q.solution1}</p>
                  </CardContent>
                </Card>
                <Card className="border-amber-200 bg-amber-50">
                  <CardContent className="p-3">
                    <p className="font-semibold text-amber-700 text-sm mb-1 flex items-center gap-1"><Lightbulb className="w-3 h-3" /> Quick Trick</p>
                    <p className="text-gray-700 text-sm leading-relaxed">{q.solution2}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex items-center justify-between pt-2">
                <Button onClick={() => setReviewIndex(Math.max(0, reviewIndex - 1))} disabled={reviewIndex === 0} variant="outline">
                  <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                </Button>
                <Button onClick={() => setReviewIndex(Math.min(lastResult.questions.length - 1, reviewIndex + 1))} disabled={reviewIndex === lastResult.questions.length - 1} className="bg-emerald-600 hover:bg-emerald-700">
                  Next <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6 py-6">
        {/* Score Header */}
        <Card className="shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 text-center">
            <Trophy className="w-16 h-16 mx-auto mb-3 opacity-90" />
            <h2 className="text-3xl font-bold">{percentage}%</h2>
            <p className="text-emerald-100 mt-1">{grade}</p>
          </div>
          <CardContent className="p-6">
            <div className="grid grid-cols-4 gap-4 text-center">
              <div><p className="text-2xl font-bold text-gray-800">{totalQuestions}</p><p className="text-xs text-gray-500">Total</p></div>
              <div><p className="text-2xl font-bold text-green-600">{correct}</p><p className="text-xs text-gray-500">Correct</p></div>
              <div><p className="text-2xl font-bold text-red-500">{incorrect}</p><p className="text-xs text-gray-500">Incorrect</p></div>
              <div><p className="text-2xl font-bold text-gray-400">{unanswered}</p><p className="text-xs text-gray-500">Unanswered</p></div>
            </div>
            <p className="text-center text-sm text-gray-500 mt-4">
              <Clock className="w-4 h-4 inline mr-1" /> Time taken: {timeMinutes}m {timeSeconds}s
            </p>
          </CardContent>
        </Card>

        {/* Section Breakdown */}
        <Card>
          <CardHeader><CardTitle className="text-lg">Section-wise Performance</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sectionData.map(s => (
                <div key={s.name} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{s.name}</span>
                    <span className="text-gray-600">{s.correct}/{s.total} ({s.percentage}%)</span>
                  </div>
                  <Progress value={s.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Topic Breakdown Chart */}
        {topicData.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-lg">Topic-wise Accuracy</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={Math.max(300, topicData.length * 30)}>
                <BarChart data={topicData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 100]} />
                  <YAxis type="category" dataKey="topic" width={140} tick={{ fontSize: 11 }} />
                  <RTooltip />
                  <Bar dataKey="percentage" fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <div className="flex gap-3 justify-center">
          <Button onClick={() => setShowReview(true)} className="bg-emerald-600 hover:bg-emerald-700">
            <Eye className="w-4 h-4 mr-2" /> Review Answers
          </Button>
          <Button variant="outline" onClick={() => { resetExam(); setView('home') }}>
            <Home className="w-4 h-4 mr-2" /> Back to Home
          </Button>
        </div>
      </div>
    </div>
  )
}

// ===================== LEARNING PROFILE =====================
function LearningProfile() {
  const { examHistory, setView, clearHistory } = useExamStore()

  const aggregatedTopics = useMemo(() => {
    const topics: Record<string, { total: number; correct: number }> = {}
    examHistory.forEach(exam => {
      Object.entries(exam.topicBreakdown).forEach(([topic, data]) => {
        if (!topics[topic]) topics[topic] = { total: 0, correct: 0 }
        topics[topic].total += data.total
        topics[topic].correct += data.correct
      })
    })
    return Object.entries(topics).map(([topic, data]) => ({
      topic,
      total: data.total,
      correct: data.correct,
      percentage: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
    })).sort((a, b) => a.percentage - b.percentage)
  }, [examHistory])

  const aggregatedSections = useMemo(() => {
    const sections: Record<string, { total: number; correct: number }> = {}
    examHistory.forEach(exam => {
      Object.entries(exam.sectionBreakdown).forEach(([section, data]) => {
        if (!sections[section]) sections[section] = { total: 0, correct: 0 }
        sections[section].total += data.total
        sections[section].correct += data.correct
      })
    })
    return Object.entries(sections).map(([section, data]) => ({
      name: SECTION_INFO[section as Section]?.name || section,
      total: data.total,
      correct: data.correct,
      percentage: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
    }))
  }, [examHistory])

  const focusAreas = aggregatedTopics.filter(t => t.percentage < 50 && t.total > 0)
  const strongAreas = aggregatedTopics.filter(t => t.percentage >= 80 && t.total > 0)
  const totalAttempted = examHistory.reduce((sum, e) => sum + e.totalQuestions, 0)
  const totalCorrect = examHistory.reduce((sum, e) => sum + e.correct, 0)
  const overallAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0
  const totalTimeSpent = examHistory.reduce((sum, e) => sum + e.timeTaken, 0)

  const historyData = examHistory.map((e, idx) => ({
    exam: `Exam ${idx + 1}`,
    score: Math.round((e.correct / e.totalQuestions) * 100),
    date: new Date(e.date).toLocaleDateString(),
  }))

  const radarData = aggregatedSections.map(s => ({
    subject: s.name,
    accuracy: s.percentage,
    fullMark: 100,
  }))

  const pieData = aggregatedSections.map(s => ({
    name: s.name,
    value: s.total,
    color: s.name === 'Verbal Ability' ? '#10b981' : s.name === 'Aptitude' ? '#6366f1' : '#f59e0b',
  }))

  if (examHistory.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center shadow-lg">
          <CardContent className="p-8">
            <BarChart3 className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Exam History Yet</h2>
            <p className="text-gray-500 mb-6">Complete some mock tests to see your learning profile and analytics.</p>
            <Button onClick={() => setView('home')} className="bg-emerald-600 hover:bg-emerald-700">
              <Play className="w-4 h-4 mr-2" /> Start a Mock Test
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4">
      <div className="max-w-5xl mx-auto space-y-6 py-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setView('home')}>
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
          </Button>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <User className="w-6 h-6 text-emerald-600" /> Learning Profile
          </h1>
          <div />
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-emerald-600">{examHistory.length}</p>
              <p className="text-xs text-gray-500">Exams Taken</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-teal-600">{totalAttempted}</p>
              <p className="text-xs text-gray-500">Questions Attempted</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-amber-600">{overallAccuracy}%</p>
              <p className="text-xs text-gray-500">Overall Accuracy</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-bold text-violet-600">{Math.floor(totalTimeSpent / 60)}m</p>
              <p className="text-xs text-gray-500">Total Time Spent</p>
            </CardContent>
          </Card>
        </div>

        {/* Section Radar & Pie */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader><CardTitle className="text-lg">Section-wise Accuracy</CardTitle></CardHeader>
            <CardContent>
              {radarData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                    <PolarRadiusAxis domain={[0, 100]} />
                    <Radar name="Accuracy" dataKey="accuracy" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-gray-400 py-8">No data yet</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-lg">Questions by Section</CardTitle></CardHeader>
            <CardContent>
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                      {pieData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Legend />
                    <RTooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-gray-400 py-8">No data yet</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Performance Trend */}
        {historyData.length > 1 && (
          <Card>
            <CardHeader><CardTitle className="text-lg">Performance Trend</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="exam" />
                  <YAxis domain={[0, 100]} />
                  <RTooltip />
                  <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Focus Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-red-600">
                <TrendingDown className="w-5 h-5" /> Focus Areas (Below 50%)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {focusAreas.length > 0 ? (
                <div className="space-y-2">
                  {focusAreas.map(t => (
                    <div key={t.topic} className="flex items-center justify-between p-2 bg-red-50 rounded">
                      <span className="text-sm font-medium">{t.topic}</span>
                      <Badge className="bg-red-100 text-red-700">{t.percentage}% ({t.correct}/{t.total})</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Great job! No weak areas identified.</p>
              )}
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-green-600">
                <TrendingUp className="w-5 h-5" /> Strong Areas (Above 80%)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {strongAreas.length > 0 ? (
                <div className="space-y-2">
                  {strongAreas.map(t => (
                    <div key={t.topic} className="flex items-center justify-between p-2 bg-green-50 rounded">
                      <span className="text-sm font-medium">{t.topic}</span>
                      <Badge className="bg-green-100 text-green-700">{t.percentage}% ({t.correct}/{t.total})</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">Keep practicing to build strong areas!</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Detailed Topic Analysis */}
        <Card>
          <CardHeader><CardTitle className="text-lg">Detailed Topic Analysis</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={Math.max(300, aggregatedTopics.length * 30)}>
              <BarChart data={aggregatedTopics} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis type="category" dataKey="topic" width={140} tick={{ fontSize: 11 }} />
                <RTooltip />
                <Bar dataKey="percentage" radius={[0, 4, 4, 0]}>
                  {aggregatedTopics.map((entry, idx) => (
                    <Cell key={idx} fill={entry.percentage >= 80 ? '#10b981' : entry.percentage >= 50 ? '#f59e0b' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card className="border-emerald-200 bg-emerald-50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-emerald-700">
              <Award className="w-5 h-5" /> Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {focusAreas.length > 0 && (
              <p className="text-sm text-gray-700">
                <strong>Priority:</strong> Focus on improving <strong>{focusAreas.map(f => f.topic).join(', ')}</strong> — these topics are below 50% accuracy. Practice more questions from these areas.
              </p>
            )}
            {aggregatedTopics.filter(t => t.percentage >= 50 && t.percentage < 80).length > 0 && (
              <p className="text-sm text-gray-700">
                <strong>Moderate:</strong> Topics like {aggregatedTopics.filter(t => t.percentage >= 50 && t.percentage < 80).map(t => t.topic).join(', ')} need consistent practice to reach mastery level.
              </p>
            )}
            {strongAreas.length > 0 && (
              <p className="text-sm text-gray-700">
                <strong>Strong:</strong> You excel at {strongAreas.map(s => s.topic).join(', ')}. Maintain your edge with regular revision.
              </p>
            )}
            <p className="text-sm text-gray-700">
              <strong>Tip:</strong> Try taking full-length exams to build stamina and time management skills. Use the &quot;Quick Trick&quot; solutions to learn faster solving methods.
            </p>
          </CardContent>
        </Card>

        {/* Exam History */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Exam History</CardTitle>
            {examHistory.length > 0 && (
              <Button variant="ghost" size="sm" className="text-red-500" onClick={clearHistory}>
                <RotateCcw className="w-4 h-4 mr-1" /> Clear History
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {examHistory.map((exam, idx) => (
                <div key={exam.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">Exam {idx + 1}</p>
                    <p className="text-xs text-gray-500">{new Date(exam.date).toLocaleString()} • {exam.mode} mode</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">{Math.round((exam.correct / exam.totalQuestions) * 100)}%</p>
                    <p className="text-xs text-gray-500">{exam.correct}/{exam.totalQuestions} correct</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ===================== MAIN PAGE =====================
export default function TCSNQTPlatform() {
  const { currentView } = useExamStore()

  switch (currentView) {
    case 'home':
      return <HomeScreen />
    case 'setup':
      return <ExamSetupScreen />
    case 'exam':
      return <ExamInterface />
    case 'results':
      return <ResultsScreen />
    case 'profile':
      return <LearningProfile />
    case 'review':
      return <ResultsScreen />
    default:
      return <HomeScreen />
  }
}
