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
exports.SQSEmiter = void 0;
const common_1 = require("@nestjs/common");
const client_sqs_1 = require("@aws-sdk/client-sqs");
const sqsConnect_1 = require("./sqsConnect");
const sqsConnect_local_1 = require("./sqsConnect.local");
const config_1 = require("@nestjs/config");
const setting_dynamo_respository_1 = require("../dynamo/setting.dynamo.respository");
let SQSEmiter = class SQSEmiter {
    constructor(configService, settingDynamoRepository) {
        this.configService = configService;
        this.settingDynamoRepository = settingDynamoRepository;
        this.sqs = (0, sqsConnect_1._SQS)();
        this.mockServer = this.configService.get("awsConfig.sqs.mockServer");
    }
    async emit(body, url) {
        let sqs;
        const parameter = await this.settingDynamoRepository.getParameter("SQS_DST");
        console.log("parameter", parameter);
        if (parameter.dst === "LOCAL") {
            sqs = (0, sqsConnect_local_1._SQS_LOCAL)(this.mockServer);
            const baseUrlLocal = 'http://' + this.mockServer + ':9324/000000000000/';
            const queueName = url.split("/").at(-1);
            url = baseUrlLocal + queueName;
            console.log("SQS:::", url);
        }
        else {
            sqs = (0, sqsConnect_1._SQS)();
        }
        const command = {
            QueueUrl: url,
            MessageBody: body
        };
        console.log("QUEUESEND:::", command);
        await sqs
            .sendMessage(command);
    }
    generateUrlSqs(sqsName) {
        try {
            const awsRegion = this.configService.get("awsConfig.region");
            const awsAccountId = this.configService.get("awsConfig.accountId");
            return "https://sqs." + awsRegion + ".amazonaws.com/" + awsAccountId + "/" + sqsName;
        }
        catch (error) {
            console.log("generateUrlSqsSendSMS ERROR ::: ", error);
            return error;
        }
    }
    async sendSqs(name, body, delaySeconds) {
        let sqs;
        const respParameter = await this.settingDynamoRepository.getParameter("SQS_DST");
        let url = this.generateUrlSqs(name);
        const parameter = respParameter.dst;
        console.log("parameter", parameter);
        if (parameter === "LOCAL") {
            const options = {
                credentials: {
                    accessKeyId: 'doesnt_matter',
                    secretAccessKey: 'doesnt_matter'
                },
                endpoint: 'http://' + this.mockServer + ':9324'
            };
            sqs = new client_sqs_1.SQS(options);
            const baseUrlLocal = 'http://' + this.mockServer + ':9324/000000000000/';
            const queueName = url.split("/").at(-1);
            url = baseUrlLocal + queueName;
            console.log("SQS:::", name);
        }
        else {
            sqs = new client_sqs_1.SQS();
        }
        console.log("name::SQS:::", name);
        console.log("body::SQS:::", body);
        console.log("delaySeconds::SQS:::", delaySeconds);
        await sqs
            .sendMessage({
            QueueUrl: url,
            MessageBody: body,
            DelaySeconds: delaySeconds
        });
    }
};
exports.SQSEmiter = SQSEmiter;
exports.SQSEmiter = SQSEmiter = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService, setting_dynamo_respository_1.SettingDynamoRepository])
], SQSEmiter);
//# sourceMappingURL=sqs.emiter.js.map