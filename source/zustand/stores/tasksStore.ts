import { create } from "zustand";
import { devtools, persist } from 'zustand/middleware';
import axiosInstance from "../../utils/interceptor";
import storageService from "../../utils/storageUtils";
import axios from "axios";
import API from "../urls";
import { TASK_TYPE } from "../../assets/data/taskData";
import { BaseTask } from "../../components/tasks/TaskListCard";


type Task = {
    taskId: string,
    taskType:TASK_TYPE ,
    name: string,
    status: string,  // what type of status could be there in place of [status]
    priority: string, // what type of priority could be there in place of [priority]
    recordType: string, // what type of recordType could be there in place of [recordType]
    recordNo: string,
    assignee: string,
    squad: string, // what type of squads could be there in place of [Alpha]
    partyType: string, //what type of parties could be there in place of [Agent]
    location: string,
    notes: string,
    appointmentId: string,
    appointmentStatus: string,
    clientRefNo: string,
    dock: string | null,
    taskDuration: string | null,
    appointmentDuration: string | null,
    estimatedDuration: string | null,
    remarks: boolean | null,
    remarksData:string | null,
    dueDate: string | null,
    startedAt: string | null,
    completedAt: string | null,
    canceledAt: string | null,
    appointmentDate: string | null,
    checkIn: string | null,
    checkOut: string | null,
    signature:boolean | null,
    signatureUrl:string | null,
    driver:string|null,
truck:string|null,
moveId:string|null,
tripType:string|null,
tookanPoint:string|null,
trailer:string|null,
plannedStart:string|null,
plannedEnd:string|null,
starttedAt:string|null,
entity:string|null
chasisNo:string|null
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
signatureUrl:string,
lat:string,
lng:string,
remarks:string,
}


type notificationType = {
    allCount: number,
    unreadCount: number,
    all: [],
    unread: []
  }
  
interface TasksState {
    isLoading: boolean;
    error: string | null;
    AgendaFilters: AgendaFilterTypes,
    TaskFilters: AgendaFilterTypes,
    logiTasks: (body: AgendaTasksBodyType, onSuccess: () => void) => Promise<void>;
    performOperation: (body: any, onSuccess: () => void,onFailure:()=>void) => Promise<void>;
    getTaskDetail: (taskId: string, onSuccess: () => void) => Promise<void>;
    newTasks: [],
    TasksList: (body: TasksBodyType, onSuccess: () => void) => Promise<void>;
    clearSearch:(onSuccess:()=>void)=>Promise<void>;
    taskSearchResult:BaseTask[],
    inProgressTasks: [],
    completedTasks: [],
    cancelledTasks: [],
    task: Task,
    // newTasks: {resultsFound:string,tasks:{}[]};
    // inProgressTasks: {resultsFound:string,tasks:{}[]};
    // completedTasks: {resultsFound:string,tasks:{}[]};
    // cancelledTasks: {resultsFound:string,tasks:{}[]};
    agendaTasks: [],
    notifications: notificationType,
    getNotifications: () => Promise<void>;
}

const initialNotifications: notificationType = {
    allCount: 0,
    unreadCount: 0,
    all: [],
    unread: [],
  };
const handleApiError = (error: any, set: (state: Partial<TasksState>) => void) => {
    set({ error: error || 'An unexpected error occurred' });
    console.error(error);
  };
  
  
const useTaskStore = create<TasksState>()(    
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
            notifications: initialNotifications,


            logiTasks: async (body: AgendaTasksBodyType, onSuccess: () => void) => {  
                console.log("payload is ",body);
                                              
                set({ isLoading: true })
                try {
                    const response = await axiosInstance.post('/tmsm/1.0/logi-tasks', body);
                    if (response.status == 200) {
                        console.log("✅ API Response:", JSON.stringify(response?.data?.tasks,null,2));
                        set({
                            agendaTasks: response.data.tasks,
                            AgendaFilters: response.data.appliedFilters,
                            // task:null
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
                         
                set({ isLoading: true });        
                try {
                    const { data, status } = await axiosInstance.post(API.TASKS_LIST, body);
                    if (status === 200) {
                        console.log("✅ API Response:", JSON.stringify(data,null,2));
                        const { status: taskStatus } = data;
            
                        // Check if search is active
                        if (body?.searchFor && body?.searchFor.trim() !== "") {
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
                                // taskSearchResult: [], // Reset search results when no search term is used
                                // TaskFilters: appliedFilters || {},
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
                    // set({ error: "Error fetching tasks. Please try again." });
                } finally {
                    set({ isLoading: false });
                }
            },
            clearSearch:async(onSuccess:()=>void)=>{
                
                    set({ isLoading: true });        

                set({
                    taskSearchResult:[
                        {
                            taskId: (Math.random()*10)?.toString(),
                            taskType: "APPOINTMENT",
                            tripType: null,
                            chasisNo: null,
                            name: "Babar Task Adv Mob 1",
                            status: "New",
                            priority: "Low",
                            recordType: "loads",
                            recordNo: "LOAD-47",
                            appointmentId: "123",
                            appointmentStatus: "New",
                            appointmentDate: "2025-02-17T19:00:00.000+00:00",
                            dueDate: "2025-02-18T19:00:00.000+00:00"
                          } 
                    ] 
                   

                })
                onSuccess()
                set({ isLoading: false });        
            },
            getTaskDetail: async (taskId: string = "8", onSuccess: () => void) => {
                console.log("taskId ", taskId);
                set({ isLoading: true })
                try {
                    const response = await axiosInstance.get(`${API.TASK_DETAIL}?taskId=${taskId}`)
                    if (response.status == 200) {
                        console.log("✅ Detail API Response:", JSON.stringify(response,null,2));
                        set({ task: response?.data?.taskDetail })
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
            performOperation: async (body: TaskDetailBodyType, onSuccess: () => void,onFailure:()=>void) => {
                console.log("body is ", body);
                
                set({ isLoading: true });
                try {
                  console.log("body of perform operation is ", body);
                  const response = await axiosInstance.put('/tmsm/1.0/logi-tasks/operations', body);
                  console.log("response of operation is ", response);
              
                  if (response.status === 200) {
                    onSuccess();
                    console.log("response of operation api is ", response.data);
                    let { taskId } = body;
              
                    // Re-fetch the task details after the operation
                    const resp = await axiosInstance.get(`${API.TASK_DETAIL}?taskId=${taskId}`);
                    if (resp.status === 200) {
                      console.log("response of inside detail is  ", resp.data);
                      set({ task: resp.data.taskDetail });
                    //   onSuccess();
                    }
                  } else {
                    console.log("inside else of response 200");
                  }
                } catch (error) {
                  console.log("Unable to perform operation ", error);
                  set({ error: "unable to get Task detail" });
                  onFailure()
                } finally {
                  set({ isLoading: false });
                }
              },
              getNotifications: async () => {
                set({ isLoading: true })
                try {
                  const response = await axiosInstance.get(API.NOTIFICATIONS);
        
                  if (response?.status == 200) {
                    const { allCount, unreadCount, all, unread } = response?.data;
                    // console.log("response data is ",response.data);              
                    // const notifications = {
                    //   allCount: response?.data?.allCount,
                    //   unreadCount: response?.data?.unreadCount,
                    //   all: response?.data?.all,
                    //   unread: response?.data?.unread
                    // }
                    // set({ isLoading: false, notifications: notifications });
                    console.log(JSON.stringify(all, null, 2));            
                    set({
                      notifications: { allCount, unreadCount, all, unread },
                      isLoading: false,
                    });
                  }
                } catch (error) {
                  handleApiError(' ', set);
                }
                finally {
                  set({ isLoading: false })
                }
              },

            // performOperation: async (body: TaskDetailBodyType, onSuccess: () => void) => {
                
            //     set({ isLoading: true })
            //     try {
            //         // console.log("before ");
            //     console.log("body of perform operation is ",body);                    
            //         // const response = await axiosInstance.put(API.TASK_OPERATIONS, body)
            //         const response = await axiosInstance.put('/tmsm/1.0/logi-tasks/operations', body)
            //         console.log("response of operation is ",response);
                    
            //         if (response.status == 200) {
            //             console.log("response of operation api is ", response.data);
            //             let {taskId}=body;
            //             console.log("here id is ",taskId);
                        
            //             const resp = await axiosInstance.get(`${API.TASK_DETAIL}?taskId=${taskId}`)
            //             if (resp.status == 200) {
            //                 console.log("response of inside detail is  ", resp.data);
            //                 set({ task: resp.data.taskDetail })
            //                 onSuccess();
            //             }
            //         }
            //         else {
            //             console.log("inside else of response 200");
            //         }
            //     } catch (error) {
            //         console.log("Unable to perform operation ", error);
            //         set({ error: "unable to get Task detail" })
            //     }
            //     finally {
            //         set({ isLoading: false })
            //     }
            // },
        })),
        
);
export default useTaskStore