import { ServerlessMysql } from 'serverless-mysql';
import { ConfigService } from '@nestjs/config';
export declare class MysqlConfigReader {
    private configService;
    constructor(configService: ConfigService);
    conn(database?: string): ServerlessMysql;
}
