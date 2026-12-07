import type { Client, invitePlayerResponse, RequestResponse } from "../typings";

export async function invitePlayer(client: Client, realmId: number, xuid: string): Promise <RequestResponse<invitePlayerResponse>> {
    return client.request<invitePlayerResponse>(`/invites/${realmId}/invite/update`, {method: "PUT", body: {invites: { 
        [xuid]: "ADD"
    }}})
}