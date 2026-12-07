import type { Client } from "../typings";
import type { LeaveRealmError, leaveResponse } from "../typings/leaveRealm";

export async function leaveRealm(client: Client, realmId: number): Promise<leaveResponse> {
    return client.request<LeaveRealmError>(`/invites/${encodeURIComponent(realmId)}`, {method: "DELETE"})
}