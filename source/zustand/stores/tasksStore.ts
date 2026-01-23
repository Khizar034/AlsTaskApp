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
    page: number,
}

type TasksBodyType = {
    userId: string,
    sortBy: string,
    dueFrom: string,
    dueTo: string,
    searchFor: string,
    filters: TasksFilterTypes,
    page: number,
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
    
      all: [  // <-- Array of groups, each group = {notificationDate, notificationData: [...]}
        { notificationDate: string, notificationData: [] },        
      ],
      unread: [  // <-- Array of groups, each group = {notificationDate, notificationData: [...]}
        { notificationDate: string, notificationData: [] },        
      ],
      allCount: number,
      unreadCount: number    
  }
// type notificationType = {
//     allCount: number,
//     unreadCount: number,
//     all: [],
//     unread: []
//   }
  
interface TasksState {
    isLoading: boolean;
    hasFetched: boolean;
    error: string | null;
    AgendaFilters: AgendaFilterTypes,
    TaskFilters: AgendaFilterTypes,
    logiTasks: (body: AgendaTasksBodyType, onSuccess: () => void) => Promise<void>;
    performOperation: (body: any, onSuccess: () => void,onFailure:()=>void) => Promise<void>;
    getTaskDetail: (taskId: string) => Promise<void>;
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
    markNotificationAsRead: (notificationId: string) => Promise<void>;
    setFcmToken: (deviceId: string, notificationToken: string) => Promise<void>;
}

const initialNotifications: notificationType = {    
      all: [  // <-- Array of groups, each group = {notificationDate, notificationData: [...]}
        { notificationDate: "", notificationData: [] },        
      ],
      unread: [  // <-- Array of groups, each group = {notificationDate, notificationData: [...]}
        { notificationDate: "", notificationData: [] },
        // ...
      ],
      allCount: 0,
      unreadCount: 0
    
  };
// const initialNotifications: notificationType = {
//     allCount: 0,
//     unreadCount: 0,
//     all: [],
//     unread: [],
//   };
const handleApiError = (error: any, set: (state: Partial<TasksState>) => void) => {
    set({ error: error || 'An unexpected error occurred' });
    console.error(error);
  };
  
  
const useTaskStore = create<TasksState>()(    
        devtools((set,get) => ({
            isLoading: false,
            hasFetched: false,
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

              // console.log('body is ',body);                                                               
              // console.log('1. Setting isLoading true');                                                               
                set({ isLoading: true })
                try {
                  const start = Date.now();
                    // console.log("axiosInstande is ", axiosInstance.getUri()+" "+API.AGENDA_LIST);
                    const response = await axiosInstance.post('/tmsm/1.0/logi-tasks', body);
                    // console.log('2. API call resolved in', Date.now() - start, 'ms');
                    if (response.status == 200) {

                      const {tasks,appliedFilters} = response.data;
                      // console.log("tasks length is ",response.data);                      
                      set({
                        // agendaTasks: response.data.tasks,
                        // AgendaFilters: response.data.appliedFilters,
                        agendaTasks: tasks,
                        AgendaFilters: appliedFilters,
                        isLoading: false,  // <--- move this here!
                        hasFetched: true, // set true when done!
                      });
                      // console.log('3. Set data and isLoading false');
                      onSuccess()
                      return;
                    }
                    set({ isLoading: false, hasFetched: true }); // in case not 200
                    // console.log('4. API not 200, set isLoading false');
                } catch (error) {
                    console.log("error from agenda API call", error);
                    set({ error: "error in getLogi Tasks", isLoading: false, hasFetched: true });
                    // console.log('5. API error, set isLoading false');
                } 
            },
            TasksList: async (body: TasksBodyType, onSuccess: () => void) => {
                         
                set({ isLoading: true });        
                try {
                    const { data, status } = await axiosInstance.post(API.TASKS_LIST, body);
                    if (status === 200) {
                        // console.log("✅ API Response:", JSON.stringify(data,null,2));
                        const { status: taskStatus } = data;
            
                        // Check if search is active
                        if (body?.searchFor && body?.searchFor.trim() !== "") {
                            // console.log("🔎 Search Active: Updating taskSearchResult...");
                            set({
                                taskSearchResult: taskStatus?.searchResults?.tasks ||[]
                            });            
                        } else {
                            // console.log("📌 No Search: Updating categorized task lists...");                            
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
                            // console.log("✅ Zustand taskSearchResult Updated:", state.taskSearchResult);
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
                        
                    ] 
                   

                })
                onSuccess()
                set({ isLoading: false });        
            },
            getTaskDetail: async (taskId: string,) => {                
                
                set({ isLoading: true })
                try {
                    const response = await axiosInstance.get(`${API.TASK_DETAIL}?taskId=${taskId}`)
                    if (response.status == 200) {
                        // console.log("✅ Detail API Response:", JSON.stringify(response,null,2));
                        set({ task: response?.data?.taskDetail })
                    set({ error: null })
                        // onSuccess();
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
                // console.log("body is ", body);
                
                set({ isLoading: true });
                try {
                  // console.log("body of perform operation is ", body);
                  const response = await axiosInstance.put('/tmsm/1.0/logi-tasks/operations', body);
                  console.log("response of operation is ", response);
              
                  if (response.status === 200) {
                    onSuccess();
                    // console.log("response of operation api is ", response.data);
                    let { taskId } = body;
              
                    // Re-fetch the task details after the operation
                    const resp = await axiosInstance.get(`${API.TASK_DETAIL}?taskId=${taskId}`);
                    if (resp.status === 200) {
                      // console.log("response of inside detail is  ", resp.data);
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
                console.log("inside getNotification ");                                    
                set({ isLoading: true });
                try {
                  const response = await axiosInstance.get(API.NOTIFICATIONS);
                  console.log("response of inside getNotification ", response.data);                                    
                  if (response?.status === 200) {                                        
                    set({
                      notifications: {
                        all: response.data.all,          // already grouped by date
                        unread: response.data.unread,    // already grouped by date
                        allCount: response.data.allCount,
                        unreadCount: response.data.unreadCount,
                      },
                      // notifications: {
                      //   all: response.data.all,          // already grouped by date
                      //   unread: response.data.unread,    // already grouped by date
                      //   allCount: response.data.allCount,
                      //   unreadCount: response.data.unreadCount,
                      // },
                    });
                  }
                } catch (error) {
                  handleApiError(' ', set);
                } finally {
                  set({ isLoading: false });
                }
              },
            //   getNotifications: async () => {
            //     set({ isLoading: true })
            //     try {
            //       const response = await axiosInstance.get(API.NOTIFICATIONS);
        
            //       if (response?.status == 200) {
            //         const { allCount, unreadCount, all, unread } = response?.data;
            //         console.log(JSON.stringify(response?.data, null, 2));            
            //         // console.log("response data is ",response.data);                                  
            //         // console.log(JSON.stringify(all, null, 2));            
            //         set({
            //           notifications: { allCount, unreadCount, all, unread },
            //           isLoading: false,
            //         });
            //       }
            //     } catch (error) {
            //       handleApiError(' ', set);
            //     }
            //     finally {
            //       set({ isLoading: false })
            //     }
            //   },

              // this method is used to call api to mark notification as read
              markNotificationAsRead: async (notificationId: string) => {
                 // console.log("notificationId from store ", notificationId);

                set({ isLoading: true });
                try {
                  const response = await axiosInstance.put(API.NOTIFICATIONS + `?notificationId=${notificationId}`);
                  if (response?.status === 200) {
                    // Get access to other actions
                    const { getNotifications } = get();   // <--- This is the magic line!
                    await getNotifications();              // Call it to refresh notifications
                  }
                } catch (error) {
                    // console.log("url is ", axiosInstance.getUri()+API.NOTIFICATIONS + `notificationId=${notificationId}`);
                    
                    console.log("Error marking notification as read:", error);
                    
                  handleApiError(' ', set);
                } finally {
                  set({ isLoading: false });
                }
              },
              setFcmToken: async (deviceId: string, notificationToken: string) => {                                
                set({ isLoading: true });
                try {
                  const response = await axiosInstance.post(API.FCM_TOKEN, { deviceId, notificationToken });
                  if (response?.status === 200) {
                    // console.log("FCM token set successfully");
                                                    
                  }
                } catch (error) {                                        
                    console.log("Error setting FCM token", error);
                  handleApiError(' ', set);
                } finally {
                  set({ isLoading: false });
                }

              },
              
        })),
        
);
export default useTaskStore