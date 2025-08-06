

import API from "@/config/api";
import usePostData from "@/hooks/usePost";
import { StorageEnum } from "@/types";
import { setItem } from "@/utils/storage";
import { toast } from "sonner";



export const useSignIn = (onSuccess: any) => {
    return usePostData({
        url: API.auth.signin, mutationOptions: {
            onSuccess: (data: any) => {
                console.log("data", data);
                // if (data) {
                    // setItem(StorageEnum.Token, data.access_token);
                    // setItem(StorageEnum.User, data);
                    onSuccess(data);
                // }
            },
            onError: (error: any) => {
                console.log("error", error);
                toast.error(error?.response?.data?.message || 'Something went wrong');
            }
        }
    });
}