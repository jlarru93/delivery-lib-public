import { UserToken } from "../token";
export declare class RequestService {
    private idTransacction;
    private userToken;
    private headers;
    private ip;
    constructor();
    generateIdTransaction(): void;
    getIdTransaccion(): string;
    setHeaders(headers: any): void;
    setUserToken(headers: any): void;
    getHeader(): any;
    getUserToken(): UserToken;
    setIp(ip: any): void;
    getIp(): string;
}
