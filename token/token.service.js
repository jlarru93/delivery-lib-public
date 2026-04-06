"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenService = void 0;
const client_cognito_identity_provider_1 = require("@aws-sdk/client-cognito-identity-provider");
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const jwt_decode_1 = require("jwt-decode");
let TokenService = class TokenService {
    constructor() {
        this.cognito = new client_cognito_identity_provider_1.CognitoIdentityProviderClient();
    }
    getUserAtributes(token) {
        var _a, _b;
        console.log("getUserAtributes.token", token);
        try {
            if (!token) {
                return null;
            }
            if ((token === null || token === void 0 ? void 0 : token.split("Bearer")[1]) == null && token.split("Bearer")[1] == '') {
                return null;
            }
            const decode = (0, jwt_decode_1.default)(token);
            const userPool = decode.iss.split("/").at(-1);
            const userName = (_b = (_a = decode["cognito:username"]) !== null && _a !== void 0 ? _a : decode["phone_number"]) !== null && _b !== void 0 ? _b : decode["email"];
            return this.getUserAtributesFromCognito(userName, userPool);
        }
        catch (error) {
            return null;
        }
    }
    getUserAtributesFromCognito(userName, userPool) {
        if (!userName || !userPool) {
            return null;
        }
        const input = {
            UserPoolId: userPool,
            Username: userName,
        };
        const command = new client_cognito_identity_provider_1.AdminGetUserCommand(input);
        return (0, rxjs_1.from)(this.cognito.send(command)).pipe((0, rxjs_1.map)((output) => this.formatAttributes(output.UserAttributes))).toPromise();
    }
    formatAttributes(attributes) {
        const formattedAttributes = {};
        attributes.forEach(attr => {
            let attName = attr.Name;
            attName = attName.includes("custom:") ? attName.substring(7) : attName;
            formattedAttributes[attName] = attr.Value;
        });
        return formattedAttributes;
    }
};
exports.TokenService = TokenService;
exports.TokenService = TokenService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TokenService);
//# sourceMappingURL=token.service.js.map