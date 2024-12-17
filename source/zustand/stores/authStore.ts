import { create } from "zustand";
import axiosInstance from "../../utils/interceptor";
import { PROD_AUTH, DEV_AUTH,ENVIRONMENT,DEV_DOMAIN,PROD_DOMAIN } from '@env';
import storageService from "../../utils/storageUtils";
import axios from "axios";
import { log } from "console";
import { LoginScreenProps } from "../../screens/auth/login";

// Body types of auth Apis

type loginApiBodyType={
    password:string,
    username:string
}

interface ApiState {
    user: any;
    isLoading: boolean;
    error: string | null;
    isLoggedIn:boolean,
    LoginUser: (username:string,password:string,onSuccess:()=>void) => Promise<void>;
    LogoutUser: (body: {}) => Promise<void>;
    getUserDetail:() => Promise<any>;
    getForgotPassword:(email: string,) => Promise<void>;
    resetPassword:(otp:string,password: string,) => Promise<void>;
  }

const useAuthStore=create<ApiState>((set)=>({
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
                  set({ user: userData, isLoggedIn:true, isLoading: false });                  
                // here i wanna navigate the user to Main
                onSuccess();
              }                      
              }
        } catch (error) {            
            set({error:"Invalid username or password"})            
        }finally{
            set({isLoading:false})
        }
    },

    LogoutUser: async (body:{})=>{
        set({isLoading:true})        
        try {           
            const response = await axiosInstance.post('/asm/1.0/user/logout', body);              
              set({ user: null, isLoading: false });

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
}))

export default useAuthStore