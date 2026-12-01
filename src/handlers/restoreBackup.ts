import { Client, RequestResponse, restoreBackUpResponse } from "../typings";

export async function restoreBackup(client: Client, realmId: number, backupId: string): Promise <RequestResponse<restoreBackUpResponse>> {
    return client.request<restoreBackUpResponse>(`/worlds/${realmId}/backups?backupId=${backupId}`, {method: "PUT"})
}