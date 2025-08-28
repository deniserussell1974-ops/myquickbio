"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.incrementScanFunction = void 0;
const backend_1 = require("@aws-amplify/backend");
exports.incrementScanFunction = (0, backend_1.defineFunction)({
    name: 'increment-scan',
    runtime: 20,
    timeoutSeconds: 30,
    memoryMB: 512
});
