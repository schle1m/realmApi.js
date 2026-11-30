import { Client, RequestResponse } from "../typings";
import { getBackupResponse } from "../typings/getBackups";

export async function getBackups(client: Client, realmId: number): Promise <RequestResponse<getBackupResponse>> {
    return client.request<getBackupResponse>(`/worlds/${realmId}/backups`)
}