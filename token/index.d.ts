export * from './token.module';
export * from './token.service';
export declare const getUserFromToken: (token: string) => UserToken;
export declare class UserToken {
    id: number;
    type: string;
    name: string;
    zoneIds: string;
    phone_number?: string;
    userPool?: string;
    userName?: string;
    clientId?: string;
    email?: string;
}
