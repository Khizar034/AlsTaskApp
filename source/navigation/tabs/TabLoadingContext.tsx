import React, { createContext, useState, useContext, ReactNode } from 'react';

type LoadingState = { [tabName: string]: boolean };

interface TabLoadingContextProps {
  loading: LoadingState;
  setTabLoading: (tabName: string, isLoading: boolean) => void;
}

const TabLoadingContext = createContext<TabLoadingContextProps | undefined>(undefined);

export const useTabLoading = () => {
  const context = useContext(TabLoadingContext);
  if (!context) {
    throw new Error('useTabLoading must be used within a TabLoadingProvider');
  }
  return context;
};

interface TabLoadingProviderProps {
  children: ReactNode;
}

export const TabLoadingProvider: React.FC<TabLoadingProviderProps> = ({ children }) => {
  const [loading, setLoading] = useState<LoadingState>({});

  const setTabLoading = (tabName: string, isLoading: boolean) => {
    setLoading(prev => ({ ...prev, [tabName]: isLoading }));
  };

  return (
    <TabLoadingContext.Provider value={{ loading, setTabLoading }}>
      {children}
    </TabLoadingContext.Provider>
  );
};
