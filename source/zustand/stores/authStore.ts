import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import axiosInstance from '../../utils/interceptor';
import storageService from '../../utils/storageUtils';
import { PROD_AUTH, DEV_AUTH, ENVIRONMENT, DEV_DOMAIN, PROD_DOMAIN } from '@env';
import API from "../urls";
// Body types of auth Apis

type LoginApiBodyType = {
  password: string,
  username: string
}



interface AuthState {
  user: any;
  isLoading: boolean;
  error: string | null;
  isLoggedIn: boolean,  
  LoginUser: (username: string, password: string, onSuccess: () => void,accessToken?:string) => Promise<void>;
  LogoutUser: (body: {}, successCallback: () => void) => Promise<void>;
  getUserDetail: () => Promise<any>;  
  getForgotPassword: (email: string,) => Promise<boolean>;
  resetPassword: (otp: string, password: string,) => Promise<boolean>;
}

// API Endpoints
// const API = {
//   LOGIN: '/asm/1.0/user/token',
//   USER_DETAILS: '/asm/1.0/user/details',
//   LOGOUT: '/asm/1.0/user/logout',
//   FORGOT_PASSWORD: '/asm/1.0/request-forgot-password',
//   RESET_PASSWORD: '/asm/1.0/confirm-forgot-password',
//   NOTIFICATIONS: '/nsm/1.0/logi-tasks/notifications',
// };

//  '/asm/1.0/user/token'
//  `/asm/1.0/user/details`
//  '/asm/1.0/user/logout'
//  `/asm/1.0/user/details`
//  `/nsm/1.0/logi-tasks/notifications`
//  /asm/1.0/request-forgot-password
//  /asm/1.0/confirm-forgot-password

const handleApiError = (error: any, set: (state: Partial<AuthState>) => void) => {
  set({ error: error || 'An unexpected error occurred' });
  console.error(error);
};



const useAuthStore = create<AuthState>()(
  persist(
    devtools((set) => ({
      user: null,
      isLoading: false,
      error: null,
      isLoggedIn: false,
      // notifications: initialNotifications,

      // LoginUser: async (username: string, password: string, onSuccess: () => void) => {
      //   set({ isLoading: true, error: null })
      //   const token = ENVIRONMENT == "PRODUCTION" ? PROD_AUTH : DEV_AUTH;

      //   try {
      //     console.log("axios instance ",axiosInstance.getUri()+""+API.LOGIN);
      //     console.log("token is  ",token);
      //     const { data: loginData } = await axiosInstance.post(API.LOGIN, { username, password }, {
      //       headers: { 'Authorization': `Basic ${token}`, 'Origin': 'mobile' },
      //     });
          
      //     // const loginData = response.data;
      //     const result = await storageService.setItem('userToken', loginData?.accessToken);
      //     if (result=="Saved in DB") {
      //       console.log("resulted token is ",result);
            
      //       // get userDetail after getting access Token
      //       const { data: userDetails } = await axiosInstance.get(API.USER_DETAILS);
      //       const userData = userDetails?.userDetail;
      //       if (userData) {
      //         // console.log("user deail is ",userData);
      //         // await storageService.setItem("userDetail",userData); // no need because we already use persist
      //         set({ user: userData, isLoggedIn: true, isLoading: false });
      //         onSuccess();
      //       }
      //     }
      //   } catch (error) {
      //     handleApiError("Invalid username or password", set);
      //     console.log("error logging in ",error);
      //     // set({ error: "Invalid username or password" })
      //   } finally {
      //     set({ isLoading: false })
      //   }
      // },
      LoginUser: async (username: string, password: string, onSuccess: () => void,accessToken?:string) => {
        set({ isLoading: true, error: null })
        const token = ENVIRONMENT == "PRODUCTION" ? PROD_AUTH : DEV_AUTH;

        try {
          console.log("axios instance ",axiosInstance.getUri()+""+API.LOGIN);
          console.log("Basic token is  ",token);
          console.log("Auth token is  ",accessToken);
          const tokenToUse = accessToken?`Bearer ${accessToken}`:`Basic ${token}`;
          console.log("tokenToUse is  ",tokenToUse);
          
          const { data: loginData } = await axiosInstance.post(API.LOGIN, { username, password }, {
            headers: { 'Authorization':tokenToUse , 'Origin': 'mobile' },
          });
          
          // const loginData = response.data;
          const result = await storageService.setItem('userToken', loginData?.accessToken);
          if (result=="Saved in DB") {
            console.log("resulted token is ",result);
             
            // get userDetail after getting access Token
            console.log("axiosInstance ",axiosInstance.getUri()+""+API.USER_DETAILS);
            
            const { data: userDetails } = await axiosInstance.get(API.USER_DETAILS);
            console.log("userDetails is ",userDetails);
            
            const userData = userDetails?.userDetail;
            if (userData) {
              // console.log("user deail is ",userData);
              // await storageService.setItem("userDetail",userData); // no need because we already use persist
              set({ user: userData, isLoggedIn: true, isLoading: false });
              onSuccess();
            }
          }
        } catch (error) {
          handleApiError("Invalid username or password", set);
          console.log("error logging in ",error);
          // set({ error: "Invalid username or password" })
        } finally {
          set({ isLoading: false })
        }
      },

      LogoutUser: async (body: {}, successCallback) => {
        set({ isLoading: true });
        try {
          const response = await axiosInstance.post(API.LOGOUT, body);
          if (response.status == 200) {
            successCallback();
            set({ user: null, isLoggedIn: false, isLoading: false });
          }
        } catch (error) {
          // set({ error: '' });
          handleApiError(' ', set);
        } finally {
          set({ isLoading: false });
        }
      },

      getUserDetail: async () => {
        set({ isLoading: true });
        try {
          const response = await axiosInstance.get(API.USER_DETAILS);
          set({ isLoading: false });
          return response;
        } catch (error) {
          // set({ error: '' });
          handleApiError(' ', set);
        } finally {
          set({ isLoading: false });
        }
      },

      getForgotPassword: async (email: string) => {
        set({ isLoading: true });
        try {
          const response = await axiosInstance.get(`${API.FORGOT_PASSWORD}?email=${email}`);
          if(response){
            console.log(JSON.stringify(response, null, 2));          
            set({ isLoading: false });
            return true
          }          
          //   return "response"
        } catch (error) {
          console.log("error is ",error);
          return false
          // set({ error: '' });
          // handleApiError(' ', set);
        } finally {
          set({ isLoading: false });
        }
      },

      resetPassword: async (otp: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await axiosInstance.get(`${API.RESET_PASSWORD}?otp=${otp}&password=${password}`);          
          if(response){
            console.log(JSON.stringify(response, null, 2));          
            set({ isLoading: false });
            return true
          } 
          //   return response
        } catch (error) {
          console.log("error is ",error);
          return false
          // set({ error: '' });
          // handleApiError(' ', set);
        } finally {
          set({ isLoading: false });
        }
      },      
    })),
    {
      name: "auth-storage", // Unique name for the storage 
      storage: storageService, // You can use AsyncStorage for React Native
    }
  )
);
export default useAuthStore;
