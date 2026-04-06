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
exports.SettingDynamoRepository = void 0;
const common_1 = require("@nestjs/common");
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const util_dynamodb_1 = require("@aws-sdk/util-dynamodb");
let SettingDynamoRepository = class SettingDynamoRepository {
    constructor() {
        this.dynamo = new client_dynamodb_1.DynamoDBClient();
    }
    async getParameter(parameterName, order) {
        var params = {
            TableName: "Parameters",
            Key: {
                'name': { S: parameterName },
                'order': { S: order !== null && order !== void 0 ? order : '0' }
            }
        };
        const command = new client_dynamodb_1.GetItemCommand(params);
        const consult = await this.dynamo.send(command);
        console.log("SettingDynamoRepository.getParameter.consult:::", JSON.stringify(consult));
        const resp = (0, util_dynamodb_1.unmarshall)(consult.Item);
        console.log("SettingDynamoRepository.getParameter.resp:::", resp);
        return resp;
    }
};
exports.SettingDynamoRepository = SettingDynamoRepository;
exports.SettingDynamoRepository = SettingDynamoRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], SettingDynamoRepository);
//# sourceMappingURL=setting.dynamo.respository.js.map