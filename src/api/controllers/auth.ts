import {TSignInResponse} from "../../types/server.ts";


export const authApiAdapter = {
    async signIn({email, password}: { email: string, password: string }): Promise<TSignInResponse> {
        console.log("email", email, "password", password)
        return {
            data: {token: "TOKEN"}, status: "SUCCESS"
        }
    }
}