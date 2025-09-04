import { useState, useEffect } from "react";

//===========================================

export default function useFetch<T>(url: string) {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    //===========================================

    useEffect(() => {
        let isCancelled = false;

        async function fetchData() {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`HTTP error ${response.status}`);
                }

                const json = await response.json();

                if (!isCancelled) {
                    setData(json);
                }
            } catch (err) {
                if (!isCancelled) {
                    setError((err as Error).message || "Unknown error");
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        }

        fetchData();

        return () => {
            isCancelled = true;
        };
    }, [url]);

    //===========================================

    return { data, isLoading, error };
}
