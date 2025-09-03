import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

/**
 * MyQuickBio Data Schema - MVP Version
 * 
 * Minimal schema for bio sharing via QR codes.
 * Just the essentials: create bio → get QR → share → track views
 */

const schema = a.schema({
  // Bio model - simplified for MVP
  Bio: a.model({
    // Custom ID for URL-friendly identifiers (e.g., "demo-abc123")
    bioId: a.string().required(),
    
    // Core bio content - THE ESSENTIALS
    name: a.string().required(), // Display name
    content: a.string().required(), // The bio text (500 chars)
    
    // Basic tracking
    viewCount: a.integer().default(0), // How many times viewed
    
    // Timestamps (automatic)
    createdAt: a.datetime(),
    updatedAt: a.datetime(),
  })
  .identifier(['bioId']) // Use bioId as primary key
  .authorization(allow => [
    // Public can do everything for MVP (no auth yet)
    allow.publicApiKey()
  ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 365, // Long-lived for printed QR codes
      description: 'Public API Key for QR scanning'
    },
  },
});
