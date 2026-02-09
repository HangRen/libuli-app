import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useSettingsStore = create(
    persist(
        (set) => ({
            theme: 'light', // 'light' | 'dark'
            apiKey: '',
            privacyMode: false,
            monthlyBudget: 0,
            defaultGiftAmount: 200,
            remindersEnabled: true,

            setTheme: (theme) => set({ theme }),
            setApiKey: (apiKey) => set({ apiKey }),
            togglePrivacyMode: () => set((state) => ({ privacyMode: !state.privacyMode })),
            setMonthlyBudget: (amount) => set({ monthlyBudget: amount }),
            setDefaultGiftAmount: (amount) => set({ defaultGiftAmount: amount }),
            toggleReminders: () => set((state) => ({ remindersEnabled: !state.remindersEnabled })),
        }),
        {
            name: 'libuli-settings',
        }
    )
);

export default useSettingsStore;
