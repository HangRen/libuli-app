import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export const CATEGORIES = ['婚宴', '生日', '满月', '乔迁', '升学', '白事', '压岁钱', '其他'];

const useRecordStore = create(
    persist(
        (set, get) => ({
            records: [],

            // Actions
            addRecord: (record) => set((state) => ({
                records: [{
                    id: uuidv4(),
                    createdAt: new Date().toISOString(),
                    ...record
                }, ...state.records]
            })),

            updateRecord: (id, updatedRecord) => set((state) => ({
                records: state.records.map((r) => r.id === id ? { ...r, ...updatedRecord } : r)
            })),

            deleteRecord: (id) => set((state) => ({
                records: state.records.filter((r) => r.id !== id)
            })),

            // Derived/Helper methods could be implemented here or as selectors
            getRecordsByContact: (name) => {
                return get().records.filter(r => r.name === name);
            },

            getStats: () => {
                const records = get().records;
                const totalReceived = records
                    .filter(r => r.type === 'receive')
                    .reduce((sum, r) => sum + Number(r.amount), 0);
                const totalGiven = records
                    .filter(r => r.type === 'give')
                    .reduce((sum, r) => sum + Number(r.amount), 0);
                return {
                    totalReceived,
                    totalGiven,
                    net: totalReceived - totalGiven // This is technically net income. If user wants "net expense", flip signs.
                };
            }
        }),
        {
            name: 'libuli-records',
            partialize: (state) => ({ records: state.records }),
        }
    )
);

export default useRecordStore;
