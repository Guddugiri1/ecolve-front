

// import API from '@/config/api';
// import instance from '@/config/instance';
// import { StorageEnum } from '@/utils/enums';
// import { setItem } from '@/utils/storage';
// import { usePostData } from '@pavandeep/react-query-hooks';
// import { toast } from 'sonner';
// export const useLogin = (onSuccess:any) => {
//     return usePostData(instance,{url: API.auth.login,mutationOptions:{
//         onSuccess:(data:any)=>{
//             console.log("data",data);
//             if(data){
//                 setItem(StorageEnum.Token,data.access_token);
//                 setItem(StorageEnum.User,data);
//                 onSuccess(data);
//             }
//         },
//         onError:(error:any)=>{
//             toast.error(error?.response?.data?.message || 'Something went wrong');
//         }
//     },toast});
// }

import API from "@/config/api";
import usePostData from "@/hooks/usePost";
import useAuthStore from "@/stores/useAuthStore";
import { StorageEnum } from "@/types";
import { setItem } from "@/utils/storage";
import { toast } from "sonner";



export const useLogin = (onSuccess: any) => {
    const { actions:{setUserInfo} }=useAuthStore()
    return usePostData({
        url: API.auth.login, mutationOptions: {
            onSuccess: (data: any) => {
                console.log("data", data);
                if (data) {
                    setItem(StorageEnum.Token, data.access_token);
                    setItem(StorageEnum.User, data);
                    setUserInfo(data);
                    
                    onSuccess(data);
                }
            },
            onError: (error: any) => {
                toast.error(error?.response?.data?.message || 'Something went wrong');
            }
        }
    });
}