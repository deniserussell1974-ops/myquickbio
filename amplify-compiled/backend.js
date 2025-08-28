"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const backend_1 = require("@aws-amplify/backend");
const resource_1 = require("./data/resource");
const resource_2 = require("./functions/create-bio/resource");
const resource_3 = require("./functions/increment-scan/resource");
/**
 * @see https://docs.amplify.aws/react/build-a-backend/ to add storage, functions, and more
 */
const backend = (0, backend_1.defineBackend)({
    data: resource_1.data,
    createBioFunction: resource_2.createBioFunction,
    incrementScanFunction: resource_3.incrementScanFunction
});
