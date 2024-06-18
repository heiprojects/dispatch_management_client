import { TAgent } from "./data"


export type TApiResponse<T> = {
    data: T,
    status: "ERROR" | "SUCCESS"
}

export type TGetAgentsResponse = TApiResponse<{
    agents: TAgent[]
}>

export type TCreateAgentResponse = TApiResponse<{
    agentID: number
}>

export type TSignInResponse = TApiResponse<{
    token: string
}>