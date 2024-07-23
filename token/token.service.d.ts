import { CognitoIdentityProviderClient } from "@aws-sdk/client-cognito-identity-provider";
export declare class TokenService {
    cognito: CognitoIdentityProviderClient;
    constructor();
    getUserAtributes(userName: string, userPool: string): Promise<any>;
    formatAttributes(attributes: any): any;
}
