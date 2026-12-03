import type { baseRealm, RealmFull } from "../typings/Realm";
import type { GetInfoJson } from "../typings/getInfo";
export function isRealmPayload(json: GetInfoJson | undefined): json is baseRealm | RealmFull {
    return typeof json === "object" && json !== null && "id" in json && typeof json.id === "number";
}