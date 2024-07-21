"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SQSModule = void 0;
const common_1 = require("@nestjs/common");
const sqs_emiter_1 = require("./sqs.emiter");
const dynamo_1 = require("../dynamo");
const config_1 = require("@nestjs/config");
const app_properties_1 = require("../app.properties");
let SQSModule = class SQSModule {
};
exports.SQSModule = SQSModule;
exports.SQSModule = SQSModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                load: [app_properties_1.default],
                isGlobal: true
            }),
            dynamo_1.SettingDynamoModule
        ],
        controllers: [],
        providers: [sqs_emiter_1.SQSEmiter],
        exports: [sqs_emiter_1.SQSEmiter]
    })
], SQSModule);
//# sourceMappingURL=sqs.module.js.map