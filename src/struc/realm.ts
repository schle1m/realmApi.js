import { getIp, leaveRealm, close, open, invitePlayer, ban, unban, kick, edit, getInfo } from "../handlers";
import type { Client, leaveResponse, RequestResponse, openandcloseResponse, GetIpResponse, invitePlayerResponse, banandunbanresponse, kickResponse, editRealmResponse, getInfoResponse} from "../typings";
import type { baseRealm, RealmFull } from "../typings/Realm";

export interface RealmClass {
    realm: baseRealm | RealmFull;
    getIp(): Promise<RequestResponse<GetIpResponse>>;
    leave(): Promise<leaveResponse>;
    open(): Promise<RequestResponse<openandcloseResponse>>;
    close(): Promise<RequestResponse<openandcloseResponse>>;
    invitePlayer(xuid: string): Promise <RequestResponse<invitePlayerResponse>>
    ban(xuid: string): Promise <RequestResponse<banandunbanresponse>>;
    unban(xuid: string): Promise <RequestResponse<banandunbanresponse>>
    kick(xuid: string): Promise <RequestResponse<kickResponse>>
    edit(name?: string, description?: string): Promise <RequestResponse<editRealmResponse>>
    getInfo(): Promise <getInfoResponse>
}

export class Realm implements RealmClass {
    realm: baseRealm | RealmFull;
    #client: Client;
    realmId: number;

    constructor(realm: baseRealm | RealmFull, client: Client) {
        this.realm = realm;
        this.#client = client
        this.realmId = realm.id
    }
    async getIp(): Promise<RequestResponse<GetIpResponse>> {
        return getIp(this.#client, this.realmId)
    }
    async leave(): Promise<leaveResponse> {
        return leaveRealm(this.#client, this.realmId)
    }
    async close(): Promise <RequestResponse<openandcloseResponse>> {
        return close(this.#client, this.realmId)
    }
    async open(): Promise <RequestResponse<openandcloseResponse>> {
        return open(this.#client, this.realmId)
    }
    async invitePlayer(xuid: string): Promise <RequestResponse<invitePlayerResponse>> {
        return invitePlayer(this.#client, this.realmId, xuid)
    }
    async ban(xuid: string): Promise <RequestResponse<banandunbanresponse>> {
        return ban(this.#client, this.realmId, xuid)
    }
    async unban(xuid: string): Promise <RequestResponse<banandunbanresponse>> {
        return unban(this.#client, this.realmId, xuid)
    }
    async kick(xuid: string): Promise <RequestResponse<kickResponse>> {
        return kick(this.#client, this.realmId, xuid)
    }
    async edit(name?: string, description?: string): Promise<RequestResponse<editRealmResponse>> {
        return edit(this.#client, this.realmId, name, description)
    }
    async getInfo(): Promise <getInfoResponse> {
        return getInfo(this.#client, this.realmId)
    }
}