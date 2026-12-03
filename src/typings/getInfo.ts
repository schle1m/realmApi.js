import type { RealmClass } from "../struc/realm";
import type { baseRealm, RealmFull } from "./Realm";

export type GetInfoJson = baseRealm | RealmFull | { errorCode: number; errorMsg: string } | null;

export interface getInfoResponse {
    status: number;
    json: GetInfoJson | undefined;
    realm?: RealmClass;
}