export declare class TokenService {
    private cognito;
    constructor();
    getUserAtributes(token: string): Promise<any>;
    getUserAtributesFromCognito(userName: string, userPool: string): Promise<any>;
    private formatAttributes;
}
