"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._SQS = _SQS;
const AWS = require("@aws-sdk/client-sqs");
var client = null;
function _SQS() {
    if (client == null) {
        client = new AWS.SQS({});
    }
    return client;
}
//# sourceMappingURL=sqsConnect.js.map