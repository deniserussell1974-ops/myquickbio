"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
const backend_1 = require("@aws-amplify/backend");
const resource_1 = require("../functions/create-bio/resource");
const resource_2 = require("../functions/increment-scan/resource");
const schema = backend_1.a
    .schema({
    Bio: backend_1.a.model({
        bioText: backend_1.a.string().required(),
        scanCount: backend_1.a.integer().default(0)
    })
        .authorization(allow => [
        allow.publicApiKey()
    ]),
    createBio: backend_1.a.mutation()
        .arguments({
        bioText: backend_1.a.string().required()
    })
        .returns(backend_1.a.customType({
        id: backend_1.a.string().required(),
        url: backend_1.a.string().required(),
        success: backend_1.a.boolean().required()
    }))
        .authorization(allow => [allow.publicApiKey()])
        .handler(backend_1.a.handler.function(resource_1.createBioFunction)),
    incrementBioScan: backend_1.a.mutation()
        .arguments({
        id: backend_1.a.id().required()
    })
        .returns(backend_1.a.ref('Bio'))
        .authorization(allow => [allow.publicApiKey()])
        .handler(backend_1.a.handler.function(resource_2.incrementScanFunction))
})
    .authorization(allow => [allow.publicApiKey()]);
exports.data = (0, backend_1.defineData)({
    schema,
    authorizationModes: {
        defaultAuthorizationMode: 'apiKey',
        apiKeyAuthorizationMode: {
            expiresInDays: 30
        }
    }
});
