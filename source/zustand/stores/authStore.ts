import {create} from 'zustand';
import {devtools, persist} from 'zustand/middleware';
import axiosInstance from '../../utils/interceptor';
import {PROD_AUTH, DEV_AUTH, ENVIRONMENT, DEV_DOMAIN, PROD_DOMAIN} from '@env';
import storageService from '../../utils/storageUtils';

// Body types of auth Apis

type loginApiBodyType={
    password:string,
    username:string
}
 type notificationType={
allCount:number,
unreadCount:number,
all:[],
unread:[]
 }

interface AuthState {
    user: any;
    isLoading: boolean;
    error: string | null;
    isLoggedIn:boolean,
    notifications:notificationType,
    LoginUser: (username:string,password:string,onSuccess:()=>void) => Promise<void>;
    LogoutUser: (body: {},successCallback:()=>void) => Promise<void>;
    getUserDetail:() => Promise<any>;
    getNotifications:() => Promise<any>;
    getForgotPassword:(email: string,) => Promise<void>;
    resetPassword:(otp:string,password: string,) => Promise<void>;
  }

  
const useAuthStore=create<AuthState>()(
    persist(
        devtools((set) => ({
    isLoading:false,
    error:null,
    isLoggedIn:false,
    user:null,
    notifications:[],
    LoginUser: async (username:string,password:string,onSuccess:()=>void)=>{        
        set({isLoading:true})
        const token=ENVIRONMENT=="PRODUCTION"?PROD_AUTH:DEV_AUTH;        
        try {                    
            const response = await axiosInstance.post('/asm/1.0/user/token', {username,password}, {
                headers: {'Authorization': `Basic ${token}`,'Origin':'mobile'},
              });                
              const loginData = response.data;
              const result=await storageService.setItem('userToken', loginData.accessToken);                          
              if(result){
                // get userDetail after getting access Token
                const userDetailResponse = await axiosInstance.get(`/asm/1.0/user/details`); 
              const userData = userDetailResponse?.data?.userDetail;
              if(userData){
                // console.log("user deail is ",userData);
                // await storageService.setItem("userDetail",userData); // no need because we already use persist
                  set({ user: userData, isLoggedIn:true, isLoading: false,error:null });                                  
                onSuccess(); 
              }                      
              }
        } catch (error) {            
            set({error:"Invalid username or password"}) 
            console.log("error logging in");                       
        }finally{
            set({isLoading:false})
        }
      },

      LogoutUser: async (body: {}, successCallback) => {
        set({isLoading: true});
        try {
          const response = await axiosInstance.post(
            '/asm/1.0/user/logout',
            body,
          );
          if (response.status == 200) {
            successCallback();
          }
          //   set({ user: null, isLoading: false });
        } catch (error) {
          set({error: ''});
        } finally {
          set({isLoading: false});
        }
      },
      getUserDetail: async () => {
        set({isLoading: true});
        try {
          const response = await axiosInstance.get(`/asm/1.0/user/details`);
          set({isLoading: false});
          return response;
        } catch (error) {
          set({error: ''});
        } finally {
          set({isLoading: false});
        }
      },
      getForgotPassword: async (email: string) => {
        set({isLoading: true});
        try {
          const response = await axiosInstance.get(
            `/asm/1.0/request-forgot-password?email=${email}`,
          );
          set({isLoading: false});
          //   return "response"
        } catch (error) {
          set({error: ''});
        } finally {
          set({isLoading: false});
        }
      },
      resetPassword: async (otp: string, password: string) => {
        set({isLoading: true});
        try {
          const response = await axiosInstance.get(
            `/asm/1.0/confirm-forgot-password?otp=${otp}&password=${password}`,
          );
          set({isLoading: false});
          //   return response
        } catch (error) {
          set({error: ''});
        } finally {
          set({isLoading: false});
        }
    },
    getNotifications:async ()=>{
        set({isLoading:true})
        try {            
            const response = await axiosInstance.get(`/nsm/1.0/logi-tasks/notifications`); 
            // console.log("response ",response);
            
            if(response.status==200) {
              // console.log("response data is ",response.data);              
                const notifications={
                    allCount:response?.data?.allCount,
                    unreadCount:response?.data?.unreadCount,
                    all:response?.data?.all,
                    unread:response?.data?.unread
                }
              console.log(JSON.stringify(notifications?.all,null,2));              
                set({ isLoading: false,notifications:notifications });
            }            
        } catch (error) {
            
        }
        finally{
            set({isLoading:false})
        }
    }
})),
{
    name: "auth-storage", // Unique name for the storage 
    storage: storageService, // You can use AsyncStorage for React Native
}
)
);
export default useAuthStore;
