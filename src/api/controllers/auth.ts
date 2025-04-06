import {TCheckLoggedInResponse, TSignInResponse} from "../../types/server.ts";
import {apiRequest, CustomApiPostResponse} from "../utils/fetch.ts";


export const authApiAdapter = {
    async login({username, password}: {
        username: string,
        password: string
    }): Promise<CustomApiPostResponse<TSignInResponse>> {
        return apiRequest<TSignInResponse>({
            method: "POST",
            data: {username, password},
            path: `api/token/`,
            type: "PUBLIC"
        })
    },
    async checkIsLoggedIn(){
        return apiRequest<TCheckLoggedInResponse>({
            method: "GET",
            data: {},
            path: `api/auth-check/`,
            type: "PUBLIC"
        })
    },
    async logout(){
        return apiRequest<TSignInResponse>({
            method: "POST",
            data: {},
            path: `api/logout/`,
            type: "PUBLIC"
        })
    }
}