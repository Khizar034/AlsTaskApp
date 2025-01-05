import { create } from "zustand";
import { devtools, persist } from 'zustand/middleware'
import axiosInstance from "../../utils/interceptor";
import { PROD_AUTH, DEV_AUTH, ENVIRONMENT, DEV_DOMAIN, PROD_DOMAIN } from '@env';
import storageService from "../../utils/storageUtils";

// Body types of auth Apis
export type AgendaFilterTypes = {
    status: string,
    priority: string,
    recordType: string,
    [key: string]: string
    // sortBy: string
}

type AgendaTasksBodyType = {
    userId: string,
    sortBy: string,
    dueFrom: string,
    dueTo: string,
    searchFor: string,
    filters: AgendaFilterTypes,
}

interface TasksState {
    isLoading: boolean;
    error: string | null;
    AgendaFilters: AgendaFilterTypes,
    logiTasks: (body: AgendaTasksBodyType, onSuccess: () => void) => Promise<void>;
    tasks: [];
}

const useTaskStore = create<TasksState>()(
    persist(
        devtools((set) => ({
            isLoading: false,
            error: null,
            AgendaFilters: { status: '', priority: '', recordType: '' },
            tasks: [],
            logiTasks: async (body: AgendaTasksBodyType, onSuccess: () => void) => {
                console.log("here in api call ", body);
                set({ isLoading: true })
                try {
                    const response = await axiosInstance.post('/tmsm/1.0/logi-tasks', body);
                    console.log("response is ",JSON.stringify(response.data,null,2));
                    
                    if (response.status == 200) {
                        set({
                            tasks: response.data.tasks,
                            AgendaFilters: response.data.appliedFilters
                        })
                        onSuccess()
                    }
                } catch (error) {
                    set({ error: "error in getLogi Tasks" })
                } finally {
                    set({ isLoading: false })
                }
            },
        })),
        {
            name: "task-storage", // Unique name for the storage 
            storage: storageService, // You can use AsyncStorage for React Native
        }
    )
);
export default useTaskStore