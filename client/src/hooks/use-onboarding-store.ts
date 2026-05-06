import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface OnboardingState {
  // Basic Info
  age: string;
  gender: string;
  location: string;
  
  // Taste
  tastePreferences: string[];
  
  // Allergies
  allergies: string[];
  
  // Diet
  dietType: string;
  
  // Context
  timeAvailable: string;
  hungerLevel: number; // 1-5
  peopleCount: number;
  ingredients: string;

  // Actions
  setBasicInfo: (data: { age: string; gender: string; location: string }) => void;
  toggleTaste: (taste: string) => void;
  toggleAllergy: (allergy: string) => void;
  setDietType: (diet: string) => void;
  setContext: (data: Partial<{ timeAvailable: string; hungerLevel: number; peopleCount: number; ingredients: string }>) => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      age: '',
      gender: '',
      location: '',
      tastePreferences: [],
      allergies: [],
      dietType: 'Omnivore',
      timeAvailable: '30m',
      hungerLevel: 3,
      peopleCount: 1,
      ingredients: '',

      setBasicInfo: (data) => set((state) => ({ ...state, ...data })),
      
      toggleTaste: (taste) => set((state) => {
        const exists = state.tastePreferences.includes(taste);
        return {
          tastePreferences: exists
            ? state.tastePreferences.filter(t => t !== taste)
            : [...state.tastePreferences, taste]
        };
      }),

      toggleAllergy: (allergy) => set((state) => {
        if (allergy === 'None') return { allergies: ['None'] };
        const exists = state.allergies.includes(allergy);
        const newAllergies = exists
          ? state.allergies.filter(a => a !== allergy)
          : [...state.allergies.filter(a => a !== 'None'), allergy];
        return { allergies: newAllergies.length === 0 ? [] : newAllergies };
      }),

      setDietType: (diet) => set({ dietType: diet }),
      
      setContext: (data) => set((state) => ({ ...state, ...data })),
      
      reset: () => set({
        age: '', gender: '', location: '',
        tastePreferences: [], allergies: [], dietType: 'Omnivore',
        timeAvailable: '30m', hungerLevel: 3, peopleCount: 1, ingredients: ''
      }),
    }),
    {
      name: 'smartplate-onboarding',
    }
  )
);
