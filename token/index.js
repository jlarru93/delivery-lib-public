"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserToken = exports.getUserFromToken = void 0;
__exportStar(require("./token.module"), exports);
__exportStar(require("./token.service"), exports);
const jwt_decode_1 = require("jwt-decode");
const getUserFromToken = (token) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    const deft = {
        id: -1,
        name: "-",
        type: "-",
        zoneIds: "",
        userPool: "",
        clientId: "",
        userName: "",
        email: "",
        phone_number: ""
    };
    try {
        if (!token) {
            return deft;
        }
        if ((token === null || token === void 0 ? void 0 : token.split("Bearer")[1]) == null || token.split("Bearer")[1] == '') {
            return deft;
        }
        const decode = (0, jwt_decode_1.default)(token);
        const userToken = {
            id: (_a = decode === null || decode === void 0 ? void 0 : decode.id) !== null && _a !== void 0 ? _a : -1,
            name: (_b = decode === null || decode === void 0 ? void 0 : decode.name) !== null && _b !== void 0 ? _b : "-",
            type: (_c = decode === null || decode === void 0 ? void 0 : decode.userType) !== null && _c !== void 0 ? _c : "-",
            zoneIds: (_d = decode === null || decode === void 0 ? void 0 : decode.zoneIds) !== null && _d !== void 0 ? _d : "",
            userPool: (_e = decode === null || decode === void 0 ? void 0 : decode.iss.split("/").at(-1)) !== null && _e !== void 0 ? _e : "",
            clientId: (_f = decode === null || decode === void 0 ? void 0 : decode.aud) !== null && _f !== void 0 ? _f : "",
            userName: (_j = (_h = (_g = decode["cognito:username"]) !== null && _g !== void 0 ? _g : decode["phone_number"]) !== null && _h !== void 0 ? _h : decode["email"]) !== null && _j !== void 0 ? _j : "",
            email: decode["email"],
            phone_number: decode["phone_number"]
        };
        return userToken;
    }
    catch (error) {
        return deft;
    }
};
exports.getUserFromToken = getUserFromToken;
class UserToken {
}
exports.UserToken = UserToken;
//# sourceMappingURL=index.js.map