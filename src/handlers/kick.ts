import type { Client, RealmResponse } from "../typings";
import { kickResponse } from "../typings/kick";
import { Realm } from "../struc/realm.js";
import { isRealmRef } from "../util/isvalidres.js";

export async function kick(client: Client, realmId: number, xuid: string): Promise <RealmResponse<kickResponse>> {
     const response = await client.request<kickResponse>(`/invites/${encodeURIComponent(realmId)}/invite/update`,{method: "PUT", body: {
        invites: { [xuid]: "REMOVE" }
     }})
     const realm = isRealmRef(response.json) ? response.json : response.json?.json
     if (realm && isRealmRef(realm)) {
         return { ...response, realm: new Realm(realm, client) }
     }
     return response
}