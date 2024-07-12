"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._SQS = void 0;
const AWS = require("@aws-sdk/client-sqs");
var client = null;
function _SQS() {
    if (client == null) {
        client = new AWS.SQS({});
    }
    return client;
}
exports._SQS = _SQS;
//# sourceMappingURL=sqsConnect.js.map