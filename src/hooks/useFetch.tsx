
import instance from '@/config/instance';
import { buildQueryString } from '@/utils/commonFunction';
import { BASIC_AUTH_CREDENTIALS } from '@/utils/constant';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

const useFetchData = <TData = unknown, TParams = Record<string, unknown>>({
    url,
    params = {} as TParams,
    queryOptions = {},
    enabled = true
}: {
    url: string;
    params?: TParams;
    queryOptions?: Omit<
        UseQueryOptions<TData, Error, TData>,
        'queryKey' | 'queryFn'
    >;
    enabled?: boolean;
}) => {
    return useQuery<TData, Error>({
        queryKey: [url, params],
        queryFn: async () => {

            const queryString = buildQueryString(params as Record<string, unknown>);
            const response = await instance.get({
                url: `${url}${queryString}`,
                auth: BASIC_AUTH_CREDENTIALS
            });
            if (response?.statusCode === 200) {
                return response.data;
            }
            throw new Error(response?.message || 'Failed to fetch data');
        },
        retry: 1, // Retry failed requests once
        refetchOnWindowFocus: false, // Do not refetch on window focus
        enabled: enabled, // Enable the query based on the condition
        staleTime: 0, // Fresh data every fetch
        ...queryOptions // Spread additional options for customization
    });
};

export default useFetchData;