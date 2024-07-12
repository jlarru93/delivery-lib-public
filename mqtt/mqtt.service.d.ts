import { ConfigService } from '@nestjs/config';
import { Client } from 'mqtt';
export declare class MqttService {
    private configService;
    client: Client;
    constructor(configService: ConfigService);
    push(topic: string, message: string): Promise<unknown>;
}
