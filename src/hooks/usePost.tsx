
import { useMutation, UseMutationOptions, useQueryClient } from '@tanstack/react-query';

import instance from '@/config/instance';
import { toast } from 'sonner';


// Define the response shape from the API
interface ApiResponse<T = unknown> {
    statusCode: number;
    message: string;
    data: T;
    error?: boolean;
}

// Define the props for the usePostData hook
interface UsePostDataProps<TData, TVariables> {
    url: string;
    mutationOptions?: UseMutationOptions<TData, Error, TVariables>;
    headers?: Record<string, string>;
    refetchQueries?: string[];
}

const usePostData = <TData = unknown, TVariables = unknown>({
    url,
    mutationOptions,
    headers = {},
    refetchQueries
}: UsePostDataProps<TData, TVariables>) => {
    const queryClient = useQueryClient();
    return useMutation<TData, Error, TVariables>({
        mutationFn: async (variables: TVariables) => {
            const response:any = await instance.post<ApiResponse<TData>>({
                url,
                data: variables,
                headers
            });
            console.log("response",response)

            if (response?.statusCode === 200 || response?.statusCode === 201|| response?.status_code === 200 || response?.status_code === 201) {

                toast(response?.message, {
                    description: 'Data posted successfully',
                });
                return response.data;
            }

            toast(response?.message, {
                description: 'Data posting failed'
            });
            throw new Error(response?.message || 'Failed to post data');
        },
        onSuccess: () => {
            if (refetchQueries) {
                refetchQueries.forEach((queryKey) => {
                    queryClient.refetchQueries({ queryKey: [queryKey] });
                });
            }
        },
        onError: (error: any) => {
            toast(error?.message, {
                description: 'Error occurred while posting data',
            });
        },
        ...mutationOptions
    });
};

export default usePostData;