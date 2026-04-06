export declare const getUserFromToken: (token: string) => UserToken;
export declare class UserToken {
    id: number;
    type: string;
    name: string;
    zoneIds: string;
}
