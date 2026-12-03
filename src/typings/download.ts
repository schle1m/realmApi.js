export interface downloadResponse {
    status: number;
    json: 
        {downloadUrl: string, token: string, size: number} |
        {errorCode: number, errorMsg: string}
}