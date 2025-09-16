"use client";
import useSWR from 'swr'
import fetcher from "./useFetcher";
const useProducts = () => {
    const { data, error, isLoading } = useSWR(`https://api.escuelajs.co/api/v1/products`, fetcher)
    return {
        data,
        isLoading,
        isError: error
    }
}

export default useProducts;