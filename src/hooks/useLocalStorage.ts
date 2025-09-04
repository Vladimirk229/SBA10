import { useState, useEffect } from "react";

export default function useLocalStorage<T>(key: string, initialValue: T) {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) as T : initialValue;
        } catch (error) {
            console.warn(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.warn(`Error writing to localStorage key "${key}":`, error);
        }
    }, [key, storedValue]);

    const updateStoredValue = (valueOrUpdater: T | ((prevValue: T) => T)) => {
        setStoredValue((prevValue) =>
            typeof valueOrUpdater === "function"
                ? (valueOrUpdater as (prev: T) => T)(prevValue)
                : valueOrUpdater
        );
    };

    return [storedValue, updateStoredValue] as const;
}