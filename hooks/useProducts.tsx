import useSWR from "swr";
import fetcher from "./useFetcher";
const useProducts = () => {
    const { data, error, isLoading } = useSWR(`/api/user`, fetcher)
    return {
        data,
        isLoading,
        isError: error
    }
}

export default useProducts;