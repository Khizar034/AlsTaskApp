import { create } from "zustand";
import { devtools, persist } from 'zustand/middleware';
import axiosInstance from "../../utils/interceptor";
import storageService from "../../utils/storageUtils";
import axios from "axios";
import API from "../urls";


type Task = {
    taskId: string,
    taskType?: "BASIC",
    name: string,
    status: "New",  // what type of status could be there in place of [status]
    priority: "Low", // what type of priority could be there in place of [priority]
    recordType: "declaration", // what type of recordType could be there in place of [recordType]
    recordNo: string,
    assignee: string,
    squad: "Alpha", // what type of squads could be there in place of [Alpha]
    partyType: "Agent", //what type of parties could be there in place of [Agent]
    location: string,
    notes: string,
    appointmentId: string,
    appointmentStatus: string,
    clientRefNo: string,
    dock: string | null,
    taskDuration: string | null,
    appointmentDuration: string | null,
    estimatedDuration: string | null,
    remarks: string | null,
    dueDate: string | null,
    startedAt: string | null,
    completedAt: string | null,
    canceledAt: string | null,
    appointmentDate: string | null,
    checkIn: string | null,
    checkOut: string | null
}

export type AgendaFilterTypes = {
    status: string, //need this in agenda filters and not in task filters
    priority: string,
    recordType: string,
    [key: string]: string
    // sortBy: string
}

export type TasksFilterTypes = {
    status: string,  // i don't need this  for tasks filter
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
type TaskDetailBodyType={
    taskId:string,
operation:string,
remarks:string,
}

interface TasksState {
    isLoading: boolean;
    error: string | null;
    AgendaFilters: AgendaFilterTypes,
    TaskFilters: AgendaFilterTypes,
    logiTasks: (body: AgendaTasksBodyType, onSuccess: () => void) => Promise<void>;
    performOperation: (body: any, onSuccess: () => void) => Promise<void>;
    getTaskDetail: (taskId: string, onSuccess: () => void) => Promise<void>;
    newTasks: [],
    TasksList: (body: TasksBodyType, onSuccess: () => void) => Promise<void>;
    taskSearchResult:[],
    inProgressTasks: [],
    completedTasks: [],
    cancelledTasks: [],
    task: Task,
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
            taskSearchResult:[],
            inProgressTasks: [],
            completedTasks: [],
            cancelledTasks: [],
            agendaTasks: [],

            logiTasks: async (body: AgendaTasksBodyType, onSuccess: () => void) => {
                set({ isLoading: true })
                try {
                    const response = await axiosInstance.post('/tmsm/1.0/logi-tasks', body);
                    if (response.status == 200) {
                        console.log("✅ API Response:", JSON.stringify(response,null,2));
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
                console.log("🔍 Request Body for Tasks List:", body);
            
                set({ isLoading: true });
            
                try {
                    const { data, status } = await axiosInstance.post(API.TASKS_LIST, body);
            
                    if (status === 200) {
                        console.log("✅ API Response:", JSON.stringify(data));
            
                        const { status: taskStatus, appliedFilters } = data;
            
                        // Check if search is active
                        if (body.searchFor && body.searchFor.trim() !== "") {
                            console.log("🔎 Search Active: Updating taskSearchResult...");
                            set({
                                taskSearchResult: taskStatus?.searchResults?.tasks ||[]
                            });            
                        } else {
                            console.log("📌 No Search: Updating categorized task lists...");                            
                            set({
                                newTasks: taskStatus?.new?.tasks || [],
                                inProgressTasks: taskStatus?.inProgress?.tasks || [],
                                completedTasks: taskStatus?.completed?.tasks || [],
                                cancelledTasks: taskStatus?.cancelled?.tasks || [],
                                taskSearchResult: [], // Reset search results when no search term is used
                                TaskFilters: appliedFilters || {},
                            });
                        }
                        // Verify the update
                        set(state => {
                            console.log("✅ Zustand taskSearchResult Updated:", state.taskSearchResult);
                            return state;
                        });
                        onSuccess();
                    }
                } catch (error) {
                    console.error("❌ Task API call failed:", (error as Error)?.message);
                    set({ error: "Error fetching tasks. Please try again." });
                } finally {
                    set({ isLoading: false });
                }
            },
            getTaskDetail: async (taskId: string = "8", onSuccess: () => void) => {
                console.log("taskId ", taskId);
                set({ isLoading: true })
                try {
                    const response = await axiosInstance.get(`${API.TASK_DETAIL}?taskId=${taskId}`)
                    if (response.status == 200) {
                        console.log("response is ", response.data);
                        set({ task: response.data.taskDetail })
                        onSuccess();
                    }
                    else {
                        console.log("inside else of response 200");
                    }
                } catch (error) {
                    console.log("unable to get Task detail", error);
                    set({ error: "unable to get Task detail" })
                }
                finally {
                    set({ isLoading: false })
                }
            },
            performOperation: async (body: TaskDetailBodyType, onSuccess: () => void) => {
                set({ isLoading: true })
                try {
                    // console.log("before ");
                    
                    // const response = await axiosInstance.put(API.TASK_OPERATIONS, body)
                    const response = await axiosInstance.put('/tmsm/1.0/logi-tasks/operations', body)
                    if (response.status == 200) {
                        console.log("response of operation api is ", response.data);
                        let {taskId}=body;
                        console.log("here id is ",taskId);
                        
                        const resp = await axiosInstance.get(`${API.TASK_DETAIL}?taskId=${taskId}`)
                        if (resp.status == 200) {
                            console.log("response of inside detail is  ", resp.data);
                            set({ task: resp.data.taskDetail })
                            onSuccess();
                        }
                    }
                    else {
                        console.log("inside else of response 200");
                    }
                } catch (error) {
                    console.log("Unable to perform operation ", error);
                    set({ error: "unable to get Task detail" })
                }
                finally {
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