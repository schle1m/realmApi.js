import type { RealmResponse } from "./api";
import type { baseRealm, RealmFull } from "./Realm";

export type GetInfoJson = baseRealm | RealmFull | { errorCode: number; errorMsg: string } | null;

export interface getInfoResponse extends RealmResponse<GetInfoJson> {}