"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBioFunction = void 0;
const backend_1 = require("@aws-amplify/backend");
exports.createBioFunction = (0, backend_1.defineFunction)({
    name: 'create-bio',
    runtime: 20,
    timeoutSeconds: 30,
    memoryMB: 512
});
