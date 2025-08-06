import API from "@/config/api";
import useFetchData from "@/hooks/useFetch";
import usePostData from "@/hooks/usePost";

export const useGetOrders = (id:string) => {
  return useFetchData({url:`${API.orders.getById}/${id}`, params:{}, queryOptions:{}, enabled:!!id});
}
export const useCreateOrder = (onSuccess:any) => {
  return usePostData({url:API.orders.add,mutationOptions:{
    onSuccess: (data) => {
      if (onSuccess) {
        onSuccess(data);
      }
    },
    onError: (error) => {
      console.error("Error creating order:", error);
    }
  }});
}