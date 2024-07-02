import axios from 'axios';
import config from '../../config/index';

export type CustomError = {
    errorCode: string;
    errorMessage: string;
    errorNumber: number;
};

export type CustomApiPostResponse<T> = {
    data: T | undefined;
    status: 'SUCCESS' | 'ERROR';
    error: CustomError;
};

export const apiRequest = async <T>({
                                        method,
                                        path,
                                        data,
                                        type
                                    }: {
    method: 'POST' | 'GET' | "PATCH"
    path: string;
    data: unknown;
    type: 'PUBLIC' | 'PRIVATE';
}): Promise<CustomApiPostResponse<T>> => {
    console.log("API REQUEST", "method", method, "path", path, "data", data)
    try {
        const publicHeaders: { [key: string]: string } = {
            'Content-Type': 'application/json',
        };
        const privateHeaders: { [key: string]: string } = {
            ...publicHeaders,
            // 'adminID': `${getAuthStore().admin.get().id}`
        };

        const headers = type === 'PRIVATE' ? privateHeaders : publicHeaders;

        const response = await axios<T>({
            url: `${config.API_URL}${path}`,
            method,
            headers,
            data
        });

        const serverData = response.data ?? {} as T;
        console.log("serverData", serverData)
        const serverStatusCodeDefined = response.status ?? 404;
        const serverStatus = serverStatusCodeDefined >= 200 && serverStatusCodeDefined < 300 ? 'SUCCESS' : 'ERROR';
        const errorCode = '';
        const errorMessage = '';
        const errorNumber = 0;

        return {
            data: serverData,
            status: serverStatus,
            error: {
                errorMessage,
                errorNumber,
                errorCode
            }
        };
    } catch (err) {
        console.error("err", err)
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
        return {
            data: undefined,
            status: 'ERROR',
            error: {
                errorCode: '',
                errorNumber: 0,
                errorMessage
            }
        };
    }
};