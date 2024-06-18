import axios from 'axios';
import config from '../../config/index';
import getAuthStore from '../../stores/auth';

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
    method: 'POST' | 'GET';
    path: string;
    data: unknown;
    type: 'PUBLIC' | 'PRIVATE';
}): Promise<CustomApiPostResponse<T>> => {
    try {
        const publicHeaders: { [key: string]: string } = {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        };
        const privateHeaders: { [key: string]: string } = {
            ...publicHeaders,
            'token': '',
            'adminID': `${getAuthStore().admin.get().id}`
        };

        const headers = type === 'PRIVATE' ? privateHeaders : publicHeaders;

        const response = await axios({
            url: `${config.API_URL}${path}`,
            method,
            headers,
            data
        });

        const serverData = response.data ?? {};
        const serverStatusDefined = serverData.status ?? 'SUCCESS';
        const errorCode = serverData.errorCode ?? '';
        const errorMessage = serverData.errorMessage ?? '';
        const errorNumber = serverData.errorNumber ?? 0;

        return {
            data: serverData.data,
            status: serverStatusDefined,
            error: {
                errorMessage,
                errorNumber,
                errorCode
            }
        };
    } catch (err) {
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