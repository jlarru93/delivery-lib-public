export declare class TokenService {
    private cognito;
    constructor();
    getUserAtributes(token: string): Promise<any>;
    private getUserAtributesFromCognito;
    private formatAttributes;
}
