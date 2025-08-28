import {
  a,
  defineData,
  type ClientSchema
} from '@aws-amplify/backend';
import { createBioFunction } from '../functions/create-bio/resource';
import { incrementScanFunction } from '../functions/increment-scan/resource';

const schema = a
  .schema({
    Bio: a.model({
      bioText: a.string().required(),
      scanCount: a.integer().default(0)
    })
    .authorization(allow => [
      allow.publicApiKey()
    ]),
    
    createCustomBio: a.mutation()
      .arguments({
        bioText: a.string().required()
      })
      .returns(
        a.customType({
          id: a.string().required(),
          url: a.string().required(),
          success: a.boolean().required()
        })
      )
      .authorization(allow => [allow.publicApiKey()])
      .handler(a.handler.function(createBioFunction)),
      
    incrementBioScan: a.mutation()
      .arguments({
        id: a.id().required()
      })
      .returns(a.ref('Bio'))
      .authorization(allow => [allow.publicApiKey()])
      .handler(a.handler.function(incrementScanFunction))
  })
  .authorization(allow => [allow.publicApiKey()]);

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30
    }
  }
});