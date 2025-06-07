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
exports.RequestService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
const token_1 = require("../token");
let RequestService = class RequestService {
    constructor() {
    }
    generateIdTransaction() {
        this.idTransacction = (0, uuid_1.v4)();
    }
    getIdTransaccion() {
        return this.idTransacction;
    }
    setHeaders(headers) {
        this.headers = headers;
    }
    setUserToken(headers) {
        this.userToken = (0, token_1.getUserFromToken)(headers === null || headers === void 0 ? void 0 : headers.authorization);
    }
    getHeader() {
        return this.headers;
    }
    getUserToken() {
        return this.userToken;
    }
    setIp(ip) {
        this.ip = ip;
    }
    getIp() {
        return this.ip;
    }
};
exports.RequestService = RequestService;
exports.RequestService = RequestService = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST }),
    __metadata("design:paramtypes", [])
], RequestService);
//# sourceMappingURL=request.service.js.map