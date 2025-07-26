
import axios from 'axios';
import storageService from './storageUtils';
import { PROD_AUTH, DEV_AUTH,ENVIRONMENT,DEV_DOMAIN,PROD_DOMAIN } from '@env';


// Create an instance of Axios
const axiosInstance = axios.create({
  // baseURL: ``,
  baseURL: `${ENVIRONMENT=="PRODUCTION"?PROD_DOMAIN:DEV_DOMAIN}`,
});

// Request interceptor to add Authorization header
axiosInstance.interceptors.request.use(
  async (config) => {
    // Get the token from AsyncStorage
    const token = await storageService.getItem('userToken');
    // console.log("user token is ",token);
    
    
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`; // Set the Authorization header
    }    
    
    // console.log("configuration is ",config);
    return config;
    
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;