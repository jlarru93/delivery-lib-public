export * from './token.module';
export * from './token.service';
export * from './data';
export declare const getUserFromToken: (token: string) => UserToken;
export declare class UserToken {
    id: number;
    type: string;
    name: string;
    zoneIds: string;
}
