import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface DayLog {
  id: string
  timestamp: number
  question: string
  answer: string
  mood: 'alive' | 'dead' | 'neutral'
}

export interface MorningProtocolState {
  // Step 1: Pain
  painPoints: {
    hiddenDissatisfaction: string
    topComplaints: string
    observedDesires: string
    unbearableTruth: string
  }
  
  // Step 2: Anti-Vision
  antiVision: {
    description: string
    disgustLevel: number // 1-10
    averageTuesday: string
    tenYearsLater: string
    endOfLifeRegrets: string
  }

  // Step 3: Vision
  vision: {
    description: string
    desireLevel: number // 1-10
    visionMVP: string
    oneYearLens: string
    oneMonthLens: string
    dailyLens: string
  }

  // Step 4: Identity & Strategy
  identity: {
    refusedIdentity: string // "I refuse to be..."
    desiredIdentity: string // "I am..."
    roleModel: string
    identityToGiveUp: string
    embarrassingReason: string
    protectionMechanism: string
    stuckReason: string
    actualEnemy: string
    antiVisionCompressed: string
  }

  // Day Mode Logs
  dayLogs: DayLog[]

  // UI State
  currentStep: number
  
  // Actions
  setPainPoint: (key: keyof MorningProtocolState['painPoints'], value: string) => void
  setAntiVision: (data: Partial<MorningProtocolState['antiVision']>) => void
  setVision: (data: Partial<MorningProtocolState['vision']>) => void
  setIdentity: (data: Partial<MorningProtocolState['identity']>) => void
  addDayLog: (log: Omit<DayLog, 'id' | 'timestamp'>) => void
  setStep: (step: number) => void
  resetProtocol: () => void
}

export const useProtocolStore = create<MorningProtocolState>()(
  persist(
    (set) => ({
      painPoints: {
        hiddenDissatisfaction: '',
        topComplaints: '',
        observedDesires: '',
        unbearableTruth: '',
      },
      antiVision: {
        description: '',
        disgustLevel: 5,
        averageTuesday: '',
        tenYearsLater: '',
        endOfLifeRegrets: '',
      },
      vision: {
        description: '',
        desireLevel: 5,
        visionMVP: '',
        oneYearLens: '',
        oneMonthLens: '',
        dailyLens: '',
      },
      identity: {
        refusedIdentity: '',
        desiredIdentity: '',
        roleModel: '',
        identityToGiveUp: '',
        embarrassingReason: '',
        protectionMechanism: '',
        stuckReason: '',
        actualEnemy: '',
        antiVisionCompressed: '',
      },
      dayLogs: [],
      currentStep: 0,

      setPainPoint: (key, value) =>
        set((state) => ({
          painPoints: { ...state.painPoints, [key]: value },
        })),

      setAntiVision: (data) =>
        set((state) => ({
          antiVision: { ...state.antiVision, ...data },
        })),

      setVision: (data) =>
        set((state) => ({
          vision: { ...state.vision, ...data },
        })),

      setIdentity: (data) =>
        set((state) => ({
          identity: { ...state.identity, ...data },
        })),
        
      addDayLog: (log) =>
        set((state) => ({
          dayLogs: [
            ...state.dayLogs,
            { ...log, id: crypto.randomUUID(), timestamp: Date.now() },
          ],
        })),

      setStep: (step) => set({ currentStep: step }),

      resetProtocol: () =>
        set({
          painPoints: {
            hiddenDissatisfaction: '',
            topComplaints: '',
            observedDesires: '',
            unbearableTruth: '',
          },
          antiVision: {
            description: '',
            disgustLevel: 5,
            averageTuesday: '',
            tenYearsLater: '',
            endOfLifeRegrets: '',
          },
          vision: {
            description: '',
            desireLevel: 5,
            visionMVP: '',
            oneYearLens: '',
            oneMonthLens: '',
            dailyLens: '',
          },
          identity: {
            refusedIdentity: '',
            desiredIdentity: '',
            roleModel: '',
            identityToGiveUp: '',
            embarrassingReason: '',
            protectionMechanism: '',
            stuckReason: '',
            actualEnemy: '',
            antiVisionCompressed: '',
          },
          dayLogs: [],
          currentStep: 0,
        }),
    }),
    {
      name: 'fix-my-life-storage',
    }
  )
)
