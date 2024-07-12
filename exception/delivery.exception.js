"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeliveryException = void 0;
const common_1 = require("@nestjs/common");
class DeliveryException extends common_1.HttpException {
    constructor(error, _meta) {
        super(_meta, error);
    }
}
exports.DeliveryException = DeliveryException;
//# sourceMappingURL=delivery.exception.js.map