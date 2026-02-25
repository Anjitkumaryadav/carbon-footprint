import { create } from 'zustand';

interface ActivityState {
    activities: any[];
    isLoading: boolean;
    error: string | null;
    setActivities: (activities: any[]) => void;
    addActivity: (activity: any) => void;
    setLoading: (isLoading: boolean) => void;
    setError: (error: string | null) => void;
}

export const useActivityStore = create<ActivityState>((set) => ({
    activities: [],
    isLoading: false,
    error: null,

    setActivities: (activities) => set({ activities }),

    addActivity: (activity) =>
        set((state) => ({
            activities: [activity, ...state.activities]
        })),

    setLoading: (isLoading) => set({ isLoading }),

    setError: (error) => set({ error })
}));
