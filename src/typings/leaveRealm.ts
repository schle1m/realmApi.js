import type { RequestResponse} from "./api";

export interface LeaveRealmError {
    errorCode: number;
    errorMsg: string;
}
export type leaveResponse = RequestResponse<LeaveRealmError>;