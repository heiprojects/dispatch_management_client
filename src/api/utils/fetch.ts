import axios, {AxiosError} from 'axios';
import getAuthStore from "../../stores/auth";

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
    try {
        const publicHeaders: { [key: string]: string } = {
            'Content-Type': 'application/json',
        };
        const privateHeaders: { [key: string]: string } = {
            ...publicHeaders
        };

        const headers = type === 'PRIVATE' ? privateHeaders : publicHeaders;

        const response = await axios<T>({
            url: `/api/${path}`,
            method,
            headers,
            data,
            withCredentials: true
        });

        const serverData = response.data ?? {} as T;
        const serverStatusCodeDefined = response.status ?? 200;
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
    } catch (error) {
        const parsedError = <AxiosError><unknown>error
        const serverStatusCodeDefined = parsedError?.response?.status ?? 404;
        if (serverStatusCodeDefined === 401) {
            getAuthStore().destroySession();
        }

        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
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