import type { Client, RealmsResponse, RealmListResponse } from "../typings/index.js"
import { Realm } from "../struc/realm.js"
import { isRealmRef } from "../util/isvalidres.js"

export async function getRealms(client: Client): Promise<RealmListResponse<RealmsResponse>> {
  const response = await client.request<RealmsResponse>("/worlds")
  const servers = response.json?.servers
  let realms: Realm[] | undefined
  if (Array.isArray(servers)) {
    realms = servers.map(server => {
      if (!isRealmRef(server)) {
        throw new TypeError("RealmApi.js: Response contains a realm without a valid id.")
      }
      return new Realm(server, client)
    })
  }
  return { ...response, realms }
}