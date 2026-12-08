import type { baseRealm, RealmFull, RealmReference } from "../typings/Realm";

export function isRealmRef(value: unknown): value is RealmReference {
    return typeof value === "object"
        && value !== null
        && "id" in value
        && typeof value.id === "number"
        && Number.isSafeInteger(value.id)
        && value.id > 0;
}

export function isRealmPayload(json: unknown): json is baseRealm | RealmFull {
    return isRealmRef(json);
}

export function getRealmPayload(value: unknown): baseRealm | RealmFull | undefined {
    if (isRealmPayload(value)) return value;
    if (typeof value === "object" && value !== null && "realm" in value && isRealmPayload(value.realm)) {
        return value.realm;
    }
    return undefined;
}