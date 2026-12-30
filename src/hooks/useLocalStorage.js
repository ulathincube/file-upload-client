import { useEffect } from "react";

function useLocalStorage(storageKey) {
  useEffect(() => {
    const runEffect = () => {
      const isStoredKey = window.localStorage.getItem(storageKey);
      if (isStoredKey) return JSON.parse(isStoredKey);
    };
    runEffect();
  }, [storageKey]);
}

export default useLocalStorage;
