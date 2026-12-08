import type { Client, RealmListResponse } from "../typings";
import { Realm } from "../struc/realm.js";
import { getInvitesResponse } from "../typings/getInvite";

export async function getInvites(client: Client): Promise <RealmListResponse<getInvitesResponse>> {
    const response = await client.request<getInvitesResponse>("/invites/pending")
    const invites = response.json?.invites
    let realms: Realm[] | undefined
    if (Array.isArray(invites)) {
        realms = invites.map(invite => {
            const id = Number(invite.worldId)
            if (!Number.isSafeInteger(id) || id <= 0) {
                throw new TypeError("RealmApi.js: Response contains an invite with an invalid worldId.")
            }
            return new Realm({ id }, client)
        })
    }
    return { ...response, realms }
}