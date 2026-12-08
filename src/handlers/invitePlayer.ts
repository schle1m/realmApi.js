import type { Client, invitePlayerResponse, RealmResponse } from "../typings";
import { Realm } from "../struc/realm.js";
import { isRealmRef } from "../util/isvalidres.js";

export async function invitePlayer(client: Client, realmId: number, xuid: string): Promise <RealmResponse<invitePlayerResponse>> {
    const response = await client.request<invitePlayerResponse>(`/invites/${realmId}/invite/update`, {method: "PUT", body: {invites: {
        [xuid]: "ADD"
    }}})
    const realm = isRealmRef(response.json) ? response.json : response.json?.json
    if (realm && isRealmRef(realm)) {
        return { ...response, realm: new Realm(realm, client) }
    }
    return response
}