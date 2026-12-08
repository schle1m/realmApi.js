import { getIp, leaveRealm, close, open, invitePlayer, ban, unban, kick, edit, getInfo, getBackups, restoreBackup, opPlayer, deopPlayer, getRealmInvite } from "../handlers";
import type { Client, leaveResponse, RequestResponse, openandcloseResponse, GetIpResponse, invitePlayerResponse, banandunbanresponse, kickResponse,
    editRealmResponse, getInfoResponse, getBackupResponse, restoreBackUpResponse, opandDeopResponse, getRealmInviteResponse} from "../typings";
import type { baseRealm, RealmFull, RealmReference } from "../typings/Realm";
import { assertRequiredOptions } from "../util/requiredOptions.js";
import { isRealmRef } from "../util/isvalidres.js";

export interface RealmClass {
    realm: baseRealm | RealmFull | RealmReference;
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
    getBackups(): Promise <RequestResponse<getBackupResponse>>
    restoreBackup(backupId: string): Promise <RequestResponse<restoreBackUpResponse>>
    opPlayer(xuid: string): Promise <RequestResponse<opandDeopResponse>>
    deopPlayer(xuid: string): Promise <RequestResponse<opandDeopResponse>>
    getInvite(): Promise <RequestResponse<getRealmInviteResponse>>
}

export class Realm implements RealmClass {
    realm: baseRealm | RealmFull | RealmReference;
    #client: Client;
    realmId: number;

    constructor(realm: baseRealm | RealmFull | RealmReference, client: Client) {
        assertRequiredOptions("Realm", [realm, client], 2);
        if (!isRealmRef(realm)) {
            throw new TypeError("RealmApi.js: Realm requires a valid realm id.");
        }
        this.realm = realm;
        this.#client = client;
        this.realmId = realm.id;

        const prototype = Object.getPrototypeOf(this) as Record<string, unknown>;
        for (const name of Object.getOwnPropertyNames(prototype)) {
            if (name === "constructor") continue;
            const method = prototype[name];
            if (typeof method !== "function") continue;

            Object.defineProperty(this, name, {
                configurable: true,
                writable: true,
                value: (...args: unknown[]) => {
                    assertRequiredOptions(name, args, method.length);
                    return method.apply(this, args);
                }
            });
        }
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
    async edit(name: string | undefined = undefined, description: string | undefined = undefined): Promise<RequestResponse<editRealmResponse>> {
        return edit(this.#client, this.realmId, name, description)
    }
    async getInfo(): Promise <getInfoResponse> {
        return getInfo(this.#client, this.realmId)
    }
    async getBackups(): Promise <RequestResponse<getBackupResponse>> {
        return getBackups(this.#client, this.realmId)
    }
    async restoreBackup(backupId: string): Promise <RequestResponse<restoreBackUpResponse>> {
        return restoreBackup(this.#client, this.realmId, backupId)
    }
    async opPlayer(xuid: string): Promise <RequestResponse<opandDeopResponse> > {
        return opPlayer(this.#client, this.realmId, xuid)
    }
    async deopPlayer(xuid: string): Promise <RequestResponse<opandDeopResponse>> {
        return deopPlayer(this.#client, this.realmId, xuid);
    }
    async getInvite(): Promise <RequestResponse<getRealmInviteResponse>>{
        return getRealmInvite(this.#client, this.realmId);
    }

}