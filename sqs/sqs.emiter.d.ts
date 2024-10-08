import { SQS } from "@aws-sdk/client-sqs";
import { ConfigService } from "@nestjs/config";
import { SettingDynamoRepository } from "../dynamo/setting.dynamo.respository";
export declare class SQSEmiter {
    private configService;
    private readonly settingDynamoRepository;
    sqs: SQS;
    mockServer: string;
    constructor(configService: ConfigService, settingDynamoRepository: SettingDynamoRepository);
    emit(body: string, url: string): Promise<void>;
    private generateUrlSqs;
    sendSqs(name: string, body: string, delaySeconds?: number): Promise<void>;
}
