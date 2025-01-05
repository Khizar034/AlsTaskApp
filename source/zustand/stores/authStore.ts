import { create } from "zustand";
import { devtools, persist } from 'zustand/middleware'
import axiosInstance from "../../utils/interceptor";
import { PROD_AUTH, DEV_AUTH,ENVIRONMENT,DEV_DOMAIN,PROD_DOMAIN } from '@env';
import storageService from "../../utils/storageUtils";

// Body types of auth Apis

type loginApiBodyType={
    password:string,
    username:string
}

interface AuthState {
    user: any;
    isLoading: boolean;
    error: string | null;
    isLoggedIn:boolean,
    LoginUser: (username:string,password:string,onSuccess:()=>void) => Promise<void>;
    LogoutUser: (body: {},successCallback:()=>void) => Promise<void>;
    getUserDetail:() => Promise<any>;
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

    LoginUser: async (username:string,password:string,onSuccess:()=>void)=>{        
        set({isLoading:true})
        const token=ENVIRONMENT=="PRODUCTION"?PROD_AUTH:DEV_AUTH;        
        try {                    
            const response = await axiosInstance.post('/asm/1.0/user/token', {username,password}, {
                headers: {'Authorization': `Basic ${token}`,'Origin':'mobile'},
              });    
            //   console.log("response is ",response);
              const loginData = response.data;
              const result=await storageService.setItem('userToken', loginData.accessToken);                          
              if(result){
                // get userDetail after getting access Token
                const userDetailResponse = await axiosInstance.get(`/asm/1.0/user/details`); 
              const userData = userDetailResponse?.data?.userDetail;
              if(userData){
                console.log("user deail is ",userData);
                                                
                  set({ user: userData, isLoggedIn:true, isLoading: false });                  
                // here i wanna navigate the user to Main
                onSuccess();
              }                      
              }
        } catch (error) {            
            set({error:"Invalid username or password"})            
        }finally{
            // set({isLoading:false})
        }
    },

    LogoutUser: async (body:{},successCallback)=>{
        set({isLoading:true})        
        try {           
            const response = await axiosInstance.post('/asm/1.0/user/logout', body);  
            console.log("response is ",response);
                        if(response.status==200){
                            successCallback()
                        }
            //   set({ user: null, isLoading: false });

        } catch (error) {
            set({error:""})
        }finally{
            set({isLoading:false})
        }
    },
    getUserDetail: async ()=>{
        set({isLoading:true})        
        try {           
            const response = await axiosInstance.get(`/asm/1.0/user/details`);              
              set({ isLoading: false });
              return response
        } catch (error) {
            set({error:""})
        }finally{
            set({isLoading:false})
        }
    },
    getForgotPassword: async (email:string,)=>{
        set({isLoading:true})        
        try {           
            const response = await axiosInstance.get(`/asm/1.0/request-forgot-password?email=${email}`);              
              set({ isLoading: false });
            //   return "response"
        } catch (error) {
            set({error:""})
        }finally{
            set({isLoading:false})
        }
    },
    resetPassword: async (otp:string,password:string)=>{
        set({isLoading:true})        
        try {           
            const response = await axiosInstance.get(`/asm/1.0/confirm-forgot-password?otp=${otp}&password=${password}`);              
              set({ isLoading: false });
            //   return response
        } catch (error) {
            set({error:""})
        }finally{
            set({isLoading:false})
        }
    },
})),
{
    name: "auth-storage", // Unique name for the storage 
    storage: storageService, // You can use AsyncStorage for React Native
}
)
);
export default useAuthStore