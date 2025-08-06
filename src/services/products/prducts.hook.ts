import API from "@/config/api"
import useFetchData from "@/hooks/useFetch"

export const useGetProducts = () => {
    return useFetchData({url:API.product.getAll})
}