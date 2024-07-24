import { WarmupService } from "./warmup.service";
export declare class WarmupController {
    private service;
    constructor(service: WarmupService);
    init(): string;
}
