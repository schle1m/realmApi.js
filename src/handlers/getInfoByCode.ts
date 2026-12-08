import type { Client, joinResponse, RealmResponse } from "../typings/index";
import { Realm } from "../struc/realm.js";
import { getRealmPayload } from "../util/isvalidres.js";

export async function getInfoByCode(client: Client, code: string): Promise<RealmResponse<joinResponse>> {
    const cleaned = code?.replace(/https:\/\/realms.gg\//g, "")
    const response = await client.request<joinResponse>(`/worlds/v1/link/${encodeURIComponent(cleaned)}`, {method: "GET"})
    const realm = getRealmPayload(response.json)
    if (realm) {
        return { ...response, realm: new Realm(realm, client) }
    }
    return response
}
