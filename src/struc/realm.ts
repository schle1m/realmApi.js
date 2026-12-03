import { getIp, leaveRealm } from "../handlers";
import type { Client, leaveResponse, RequestResponse } from "../typings";
import type { GetIpResponse } from "../typings/getIp";
import type { baseRealm, RealmFull } from "../typings/Realm";

export interface RealmClass {
    realm: baseRealm | RealmFull;
    getIp(): Promise<RequestResponse<GetIpResponse>>;
    leave(): Promise<leaveResponse>;
}

export class Realm implements RealmClass {
    realm: baseRealm | RealmFull;
    #client: Client;

    constructor(realm: baseRealm | RealmFull, client: Client) {
        this.realm = realm;
        this.#client = client
    }
    async getIp(): Promise<RequestResponse<GetIpResponse>> {
        return getIp(this.#client, this.realm.id)
    }
    async leave(): Promise<leaveResponse> {
        return leaveRealm(this.#client, this.realm.id)
    }
}