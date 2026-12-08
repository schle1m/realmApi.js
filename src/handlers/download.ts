import { Client, RequestResponse } from "../typings";
import { downloadResponse } from "../typings/download";

export async function download(client: Client, realmId: number, slotId: number, backUpId: string | undefined = undefined): Promise <RequestResponse<downloadResponse>> {
    return client.request(`/archive/download/world/${realmId}/${slotId}/${backUpId}`)
} 