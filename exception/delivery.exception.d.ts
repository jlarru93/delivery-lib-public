import { HttpException, HttpStatus } from "@nestjs/common";
import { MetaData } from "../data";
export declare class DeliveryException extends HttpException {
    constructor(error: HttpStatus, _meta: MetaData);
}
