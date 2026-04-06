import { ServerlessMysql } from 'serverless-mysql';
import { ConfigService } from '@nestjs/config';
export declare class MysqlConfigWriter {
    private configService;
    constructor(configService: ConfigService);
    conn(database?: string): ServerlessMysql;
}
