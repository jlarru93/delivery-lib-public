"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._SQS_LOCAL = void 0;
const AWS = require("@aws-sdk/client-sqs");
var client = null;
function _SQS_LOCAL(mockServer) {
    if (client == null) {
        const options = {
            credentials: {
                accessKeyId: 'doesnt_matter',
                secretAccessKey: 'doesnt_matter'
            },
            endpoint: 'http://' + mockServer + ':9324'
        };
        client = new AWS.SQS(options);
    }
    return client;
}
exports._SQS_LOCAL = _SQS_LOCAL;
//# sourceMappingURL=sqsConnect.local.js.map