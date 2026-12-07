import { banandunbanresponse, Client, RequestResponse } from "../typings";

export async function ban(client: Client, realmId: number, xuid: string): Promise <RequestResponse<banandunbanresponse>> {
    return client.request<banandunbanresponse>(`/worlds/${realmId}/blocklist/${xuid}`, {method: "POST"});
}