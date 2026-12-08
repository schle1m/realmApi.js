import type { baseRealm, RealmFull } from "./Realm";

export type joinResponse = | baseRealm | RealmFull
    | { errorCode: number; errorMsg: string } | { realm?: baseRealm | RealmFull }