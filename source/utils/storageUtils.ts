import AsyncStorage from '@react-native-async-storage/async-storage';

interface StorageService {
    getItem(key: string): Promise<any | null>; // Adjust the return type as needed
    setItem(key: string, value: any): Promise<string>; // Adjust the value type as needed
    removeItem(key: string): Promise<string>;
    clearAll(): Promise<string>;
}

const storageService: StorageService = {
    getItem(key: string): Promise<any | null> {
        return new Promise((resolve, reject) => {
            AsyncStorage.getItem(key)
                .then(result => {
                    if (result != null) {
                        resolve(JSON.parse(result));
                    } else {
                        resolve(null);
                    }
                })
                .catch(error => {
                    reject(error);
                });
        });
    },
    setItem(key: string, value: any): Promise<string> {
        return new Promise((resolve, reject) => {
            AsyncStorage.setItem(key, JSON.stringify(value))
                .then(() => {
                    resolve("Saved in DB");
                })
                .catch(error => {
                    reject(error);
                });
        });
    },
    removeItem(key: string): Promise<string> {
        return new Promise((resolve, reject) => {
            AsyncStorage.removeItem(key)
                .then(() => {
                    resolve("success");
                })
                .catch(error => {
                    reject(error);
                });
        });
    },
    clearAll(): Promise<string> {
        return new Promise((resolve, reject) => {
            AsyncStorage.clear()
                .then(() => {
                    resolve("Clear Succeeded");
                })
                .catch(error => {
                    reject(error);
                });
        });
    },
    
};

export default storageService;
