"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqsStrategy = void 0;
const microservices_1 = require("@nestjs/microservices");
class SqsStrategy extends microservices_1.Server {
    async listen(callback) {
        console.log('listen');
        callback();
    }
    close() {
        console.log('close');
    }
}
exports.SqsStrategy = SqsStrategy;
//# sourceMappingURL=sqs.strategy.js.map