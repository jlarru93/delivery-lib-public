"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoConnectModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
let MongoConnectModule = class MongoConnectModule {
};
exports.MongoConnectModule = MongoConnectModule;
exports.MongoConnectModule = MongoConnectModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forRoot(process.env.MONGO_PROTOCOL + "://" + process.env.MONGO_DATABASE + ":" + process.env.MONGO_PASWWORD + "@" + process.env.MONGO_CLUSTER, {
                minPoolSize: 1,
                maxPoolSize: 2,
                maxIdleTimeMS: 5 * 60 * 1000,
                dbName: process.env.MONGO_SCHEMA
            })
        ],
        providers: [],
        exports: []
    })
], MongoConnectModule);
//# sourceMappingURL=mongo.connect.module.js.map