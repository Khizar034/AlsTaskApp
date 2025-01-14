import { create } from "zustand";
import { devtools, persist } from 'zustand/middleware';
import axiosInstance from "../../utils/interceptor";
import storageService from "../../utils/storageUtils";

// Body types of auth Apis
export type AgendaFilterTypes = {
    status: string,
    priority: string,
    recordType: string,
    [key: string]: string
    // sortBy: string
}

export type TasksFilterTypes = {
    status: string,
    priority: string,
    recordType: string,
    [key: string]: string
}

type AgendaTasksBodyType = {
    userId: string,
    sortBy: string,
    dueFrom: string,
    dueTo: string,
    searchFor: string,
    filters: AgendaFilterTypes,
}

type TasksBodyType = {
    userId: string,
    sortBy: string,
    dueFrom: string,
    dueTo: string,
    searchFor: string,
    filters: TasksFilterTypes,
}

interface TasksState {
    isLoading: boolean;
    error: string | null;
    AgendaFilters: AgendaFilterTypes,
    TaskFilters: AgendaFilterTypes,
    logiTasks: (body: AgendaTasksBodyType, onSuccess: () => void) => Promise<void>;
    TasksList: (body: TasksBodyType, onSuccess: () => void) => Promise<void>;       
    newTasks: [],
    inProgressTasks: [],
    completedTasks: [],
    cancelledTasks: [],
    // newTasks: {resultsFound:string,tasks:{}[]};
    // inProgressTasks: {resultsFound:string,tasks:{}[]};
    // completedTasks: {resultsFound:string,tasks:{}[]};
    // cancelledTasks: {resultsFound:string,tasks:{}[]};
    agendaTasks: [];
}
const useTaskStore = create<TasksState>()(
    persist(
        devtools((set) => ({
            isLoading: false,
            error: null,
            AgendaFilters: { status: '', priority: '', recordType: '' },
            TaskFilters: { status: '', priority: '', recordType: '' },
            newTasks: [],
            inProgressTasks: [],
            completedTasks: [],
            cancelledTasks: [],            
            agendaTasks: [],
            
            logiTasks: async (body: AgendaTasksBodyType, onSuccess: () => void) => {
                console.log("dashboard ", body);
                set({ isLoading: true })
                try {
                    const response = await axiosInstance.post('/tmsm/1.0/logi-tasks', body);
                    if (response.status == 200) {
                        // console.log("response is ", body);
                        set({
                            agendaTasks: response.data.tasks,
                            AgendaFilters: response.data.appliedFilters
                        })
                        onSuccess()
                    }
                } catch (error) {
                    console.log("error from agenda API call", error);
                    set({ error: "error in getLogi Tasks" })
                } finally {
                    set({ isLoading: false })
                }
            },
            TasksList: async (body: TasksBodyType, onSuccess: () => void) => {
                console.log("Tasks ", body);
                set({ isLoading: true })
                try {
                    const response = await axiosInstance.post('/tmsm/1.0/logi-tasks/tasks', body);
                    if (response.status == 200) {
                        console.log("response is ", response.data);
                        set({
                            newTasks: response?.data?.status?.new?.tasks,
                            inProgressTasks: response?.data?.status?.inProgress.tasks,
                            completedTasks: response?.data?.status?.completed.tasks,
                            cancelledTasks: response?.data?.status?.cancelled.tasks,
                            TaskFilters: response?.data?.appliedFilters
                        })
                        onSuccess()
                    }
                } catch (error) {
                    console.log("error from agenda API call", error);
                    set({ error: "error in getLogi Tasks" })
                } finally {
                    set({ isLoading: false })
                }
            },
        })),
        {
            name: "task-storage",
            storage: storageService, // You can use AsyncStorage for React Native
        }
    )
);
export default useTaskStore