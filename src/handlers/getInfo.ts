import { Realm } from "../struc/realm";
import type { Client } from "../typings";
import type { GetInfoJson, getInfoResponse } from "../typings/getInfo";
import { isRealmPayload } from "../util/isvalidres";

export async function getInfo(client: Client, realmId: number): Promise<getInfoResponse> {
    const response = await client.request<GetInfoJson>(`/worlds/${realmId}`);
    const result: getInfoResponse = {
        status: response.status,
        json: response.json
    }
    if (isRealmPayload(response.json)) {
        result.realm = new Realm(response.json, client);
    }
    return result;
}