import { CustomTransportStrategy, Server } from '@nestjs/microservices';
export declare class SqsStrategy extends Server implements CustomTransportStrategy {
    listen(callback: () => void): Promise<void>;
    close(): void;
}
