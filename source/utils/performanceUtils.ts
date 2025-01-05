// debouncing functionality
type DebounceFunc<T extends any[]> = (...args: T) => void;

export const debounce = <T extends any[]>(func: DebounceFunc<T>, delay: number): DebounceFunc<T> => {
  let timeoutId: NodeJS.Timeout | null = null;

  return (...args: T) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};
